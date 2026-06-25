import { NextResponse } from "next/server";
import LocalidadModel from '../../../models/localidadModel';

//Peticion GET para obtener todas las localidades (READ)
export async function GET() {
    try {
        const localidades = await LocalidadModel.getAll(); // Llamamos al método getAll del modelo
        return NextResponse.json(localidades); // Retornamos las localidades en formato JSON
    } catch (error) {
        return NextResponse.json({ error: "Error al obtener las localidades" }, { status: 500 });
    }
}

//Peticion POST para crear una nueva localidad (CREATE)
export async function POST(request) {
    try {
        //Extraemos los datos del cuerpo de la petición
        const { Id_Localidad, Localidad } = await request.json();
        await LocalidadModel.create(Id_Localidad, Localidad); 
        return NextResponse.json({ message: "Localidad creada exitosamente" }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Error al crear la localidad" }, { status: 500 });
    }
}


