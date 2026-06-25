import { NextResponse } from "next/server";
import ModalidadModel from '../../../models/modalidadModel';

//Peticion GET para obtener todas las modalidades (READ)
export async function GET() {
    try {
        const modalidades = await ModalidadModel.getAll(); // Llamamos al método getAll del modelo
        return NextResponse.json(modalidades); // Retornamos las modalidades en formato JSON
    } catch (error) {
        return NextResponse.json({ error: "Error al obtener las modalidades" }, { status: 500 });
    }
}

//Peticion POST para crear una nueva modalidad (CREATE)
export async function POST(request) {
    try {
        //Extraemos los datos del cuerpo de la petición
        const { ID_MODALIDAD, MODALIDADCORTE } = await request.json();
        await ModalidadModel.create(ID_MODALIDAD, MODALIDADCORTE);
        return NextResponse.json({ message: "Modalidad creada exitosamente" }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Error al crear la modalidad" }, { status: 500 });
    }
}
