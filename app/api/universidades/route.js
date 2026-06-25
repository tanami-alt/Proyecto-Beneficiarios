import { NextResponse } from "next/server";
import UniversidadModel from '../../../models/universidadModel';

//Peticion GET para obtener todas las universidades (READ)
export async function GET() {
    try {
        const universidades = await UniversidadModel.getAll(); // Llamamos al método getAll del modelo
        return NextResponse.json(universidades); // Retornamos las universidades en formato JSON
    } catch (error) {
        return NextResponse.json({ error: "Error al obtener las universidades" }, { status: 500 });
    }
}

//Peticion POST para crear una nueva universidad (CREATE)
export async function POST(request) {
    try {
        //Extraemos los datos del cuerpo de la petición
        const { CODIGO_SNIES, NOMBRE_INSTITUCION } = await request.json();
        await UniversidadModel.create(CODIGO_SNIES, NOMBRE_INSTITUCION);
        return NextResponse.json({ message: "Universidad creada exitosamente" }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Error al crear la universidad" }, { status: 500 });
    }
}
