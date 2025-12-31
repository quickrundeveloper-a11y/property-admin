import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import fs from 'fs';
import path from 'path';
import { propertyFormSchema } from "@/lib/validations/property";

const DATA_FILE = path.join(process.cwd(), 'data', 'properties.json');

// Ensure data file exists
function ensureDataFile() {
  const dataDir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf8');
  }
}

// Read properties from file
function readProperties() {
  try {
    ensureDataFile();
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading properties:', error);
    return [];
  }
}

// Write properties to file
function writeProperties(properties: any[]) {
  try {
    ensureDataFile();
    fs.writeFileSync(DATA_FILE, JSON.stringify(properties, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing properties:', error);
    return false;
  }
}

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export async function GET(request: NextRequest) {
  try {
    console.log('📖 GET /api/properties - Reading properties...');
    
    const properties = readProperties();
    console.log(`✅ Found ${properties.length} properties`);
    
    return NextResponse.json({
      success: true,
      data: {
        properties: properties,
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalItems: properties.length,
          itemsPerPage: properties.length,
        },
      },
      source: 'local-file'
    });
  } catch (error) {
    console.error('❌ Error in GET /api/properties:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch properties',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('📝 POST /api/properties - Creating new property...');
    
    const body = await request.json();
    console.log('📋 Received data:', JSON.stringify(body, null, 2));

    // Validate form data
    const validatedData = propertyFormSchema.parse(body);
    console.log('✅ Data validation passed');

    // Read existing properties from local file
    const properties = readProperties();
    console.log(`📚 Current properties count: ${properties.length}`);

    // Create new property
    const newProperty = {
      ...validatedData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    console.log('🆕 New property created with ID:', newProperty.id);

    // Add to properties array
    properties.push(newProperty);

    // Write back to local file (PRIMARY STORAGE)
    const writeSuccess = writeProperties(properties);
    
    if (!writeSuccess) {
      throw new Error('Failed to save property to local file');
    }

    console.log('💾 Property saved successfully to local file');
    console.log(`📊 Total properties now: ${properties.length}`);

    // Save to Firebase (MANDATORY)
    console.log('🔥 Saving to Firebase...');
    const { createProperty } = await import('@/lib/services/propertyService');
    
    const firebaseProperty = await createProperty(validatedData);
    console.log('✅ Property also saved to Firebase with ID:', firebaseProperty.id);

    return NextResponse.json({
      success: true,
      data: newProperty,
      message: 'Property created successfully',
      source: 'local-file-primary',
      documentId: newProperty.id,
      totalProperties: properties.length
    }, { status: 201 });

  } catch (error: any) {
    console.error("❌ Error in POST /api/properties:", error);

    // Zod validation error
    if (error instanceof z.ZodError) {
      console.error("❌ Validation errors:", error.issues);
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: error.issues,
        },
        { status: 400 }
      );
    }

    // Other errors
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Failed to create property',
        details: error.stack
      },
      { status: 500 }
    );
  }
}
