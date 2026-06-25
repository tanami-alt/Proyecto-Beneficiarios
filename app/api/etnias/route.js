import { NextResponse } from "next/server";
import EtniaModel from '../../../models/etniaModel';

//Peticion GET para obtener todas las etnias (READ)
export async function GET() {
    try {
        const etnias = await EtniaModel.getAll(); // Llamamos al método getAll del modelo
        return NextResponse.json(etnias); // Retornamos las etnias en formato JSON
    } catch (error) {
        return NextResponse.json({ error: "Error al obtener las etnias" }, { status: 500 });
    }
}

//Peticion POST para crear una nueva etnia (CREATE)
export async function POST(request) {
    try {
        //Extraemos los datos del cuerpo de la petición
        const { ETNIA_ID, GRUPO_ETNICO } = await request.json();
        await EtniaModel.create(ETNIA_ID, GRUPO_ETNICO);
        return NextResponse.json({ message: "Etnia creada exitosamente" }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Error al crear la etnia" }, { status: 500 });
    }
}

