import { NextRequest, NextResponse } from 'next/server';
import { getProperty, updateProperty, deleteProperty } from '@/lib/services/propertyService';
import { propertyFormSchema } from '@/lib/validations/property';
import { z } from 'zod';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const property = await getProperty(id);
    
    if (!property) {
      return NextResponse.json(
        {
          success: false,
          error: 'Property not found',
        },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: property,
    });
  } catch (error) {
    console.error('Error fetching property:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch property',
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // Validate the request body
    const validatedData = propertyFormSchema.partial().parse(body);
    
    // Update the property in Firebase
    const updatedProperty = await updateProperty(id, validatedData);
    
    return NextResponse.json({
      success: true,
      data: updatedProperty,
      message: 'Property updated successfully',
    });
  } catch (error) {
    console.error('Error updating property:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: error.issues,
        },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update property',
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    console.log('🗑️ DELETE /api/properties/[id] - Deleting property:', id);
    
    // Delete from local storage first (PRIMARY STORAGE)
    const fs = require('fs');
    const path = require('path');
    const DATA_FILE = path.join(process.cwd(), 'data', 'properties.json');
    
    try {
      // Read current properties
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      const properties = JSON.parse(data);
      
      // Find property to delete
      const propertyIndex = properties.findIndex((p: any) => p.id === id);
      
      if (propertyIndex === -1) {
        console.log('❌ Property not found in local storage:', id);
        return NextResponse.json(
          {
            success: false,
            error: 'Property not found',
          },
          { status: 404 }
        );
      }
      
      // Remove property from array
      const deletedProperty = properties.splice(propertyIndex, 1)[0];
      
      // Write back to file
      fs.writeFileSync(DATA_FILE, JSON.stringify(properties, null, 2), 'utf8');
      
      console.log('✅ Property deleted from local storage:', deletedProperty.title);
      console.log(`📊 Remaining properties: ${properties.length}`);
      
    } catch (localError) {
      console.error('❌ Error deleting from local storage:', localError);
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to delete property from local storage',
        },
        { status: 500 }
      );
    }
    
    // Try to also delete from Firebase (SECONDARY STORAGE)
    try {
      console.log('🔥 Attempting to delete from Firebase...');
      await deleteProperty(id);
      console.log('✅ Property also deleted from Firebase');
    } catch (firebaseError) {
      console.warn('⚠️ Firebase delete failed (local storage already deleted):', firebaseError);
      // Don't fail the request if Firebase fails - local storage is primary
    }
    
    return NextResponse.json({
      success: true,
      message: 'Property deleted successfully',
      source: 'local-file-primary'
    });
    
  } catch (error) {
    console.error('❌ Error deleting property:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete property',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}