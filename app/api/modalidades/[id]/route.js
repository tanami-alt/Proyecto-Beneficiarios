import { NextResponse } from "next/server";
import ModalidadModel from '../../../../models/modalidadModel.js';

//Peticion PUT para actualizar una localidad ESPECIFICA (UPDATE)
export async function PUT(request, { params }) {
    try {
        //1. Extraemos el ID dinamico de la URL usando await como hicimos con el delete

        const {id} = await params; // Obtenemos el ID de la modalidad a actualizar

        //2. Extraemos los nuevos datos enviados por la vista 

        const { ID_MODALIDAD, MODALIDADCORTE } = 
        await request.json();

        //3. Llamamos al modelo para que ejecute la actualización en la base de datos
        
        await ModalidadModel.update(id, MODALIDADCORTE); 

        //4. Devolvemos una respuesta indicando que la actualización fue exitosa

        return NextResponse.json(
            { message: "Modalidad actualizada correctamente" },
        {status: 200}
    );
    } catch (error) {
        console.error("Error al actualizar la modalidad:", 
            {status:500}
        );
        return NextResponse.json({ error: "Error al actualizar la modalidad" }, { status: 500 });
    }
}

//Peticion DELETE para eliminar una localidad ESPECIFICA (DELETE)
export async function DELETE(request, { params }) {
    try {
        //1. Extraemos el ID dinamico de la URL usando await como hicimos con el put
        const {id} = await params; // Obtenemos el ID de la localidad a eliminar  

        //2. Llamamos al modelo para que ejecute la eliminación en la base de datos
        await ModalidadModel.delete(id);

        //3. Devolvemos una respuesta indicando que la eliminación fue exitosa
        return NextResponse.json(
            { message: "Registro eliminado correctamente" },
        {status: 200}
    );
    } catch (error) {

        //4. Si la consulta falla, devolvemos un error 500 indicando que hubo un problema en el servidor
        return NextResponse.json(
            { error: "Error al eliminar el registro" }, { status: 500 });
    }
}


//Al nombrar la carpeta con corchetes ([id]), le estás indicando a Next.js que se trata de una ruta dinámica. Esto te permitirá capturar automáticamente el ID del registro específico (por ejemplo, el Id_Localidad) directamente desde la URL