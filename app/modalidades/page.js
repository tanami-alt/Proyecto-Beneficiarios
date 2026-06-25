'use client' // Indica que este archivo es un componente de React que se ejecuta en el cliente

import { useState, useEffect } from 'react';
import styles from './styles.module.css'; // Importamos los estilos CSS para esta vista

export default function ModalidadesCrud() {

    // Variables de estado para guardar la informacion en la pantalla
    const [modalidades, setModalidades] = useState([]);
    const [idModalidad, setIdModalidad] = useState('');
    const [nombreModalidad, setNombreModalidad] = useState('');

    // Variables de estado
    const [editandoId, setEditandoId] = useState(null);  // Guarda el ID del registro que estamos editando
    const [idOriginal, setIdOriginal] = useState(null);

    // Funcion que se ejecuta sola al abrir la pagina y pide todos los datos (READ)
    const fetchModalidades = async () => {

        const res = await fetch('/api/modalidades'); // Llamamos a la API para obtener todas las modalidades

        const data = await res.json(); // Convertimos la respuesta a JSON

        setModalidades(data); // Guardamos los datos en la variable de estado

    };

    // useEffect hace que la funcion fetchModalidades se ejecute una sola vez al abrir la pagina
    useEffect(() => {

        fetchModalidades(); // Llamamos a la funcion para obtener los datos

    }, []); // El array vacio indica que solo se ejecuta una vez al montar el componente

    // Funcion para borrar un registro (DELETE)
    const borrarModalidad = async (id) => {

        await fetch(`/api/modalidades/${id}`, {

            method: 'DELETE'

        }); // Llamamos a la API para borrar la modalidad

        fetchModalidades(); // Actualizamos la lista de modalidades

    };

    const prepararEdicion = (mod) => {

        setIdOriginal(mod.ID_MODALIDAD);

        setIdModalidad(mod.ID_MODALIDAD); // Guardamos el Id_Localidad en la variable de estado

        setNombreModalidad(mod.MODALIDADCORTE); // Guardamos el nombre de la modalidad en la variable de estado
 
        setEditandoId(true);

    };

    //Funcion modificada para guardar ( Sirve para crear y actualizar registros )

    const guardarModalidad = async (e) => {

        e.preventDefault(); // Evitamos que la pagina se recargue al enviar el formulario

        if (editandoId) {

            // Si editandoId tiene un valor, hacemos un PUT para actualizar el registro existente

            await fetch(`/api/modalidades/${idOriginal}`, {

                method: 'PUT',

                headers: {

                    'Content-Type': 'application/json'

                },

                body: JSON.stringify({

                    ID_MODALIDAD: idModalidad,

                    MODALIDADCORTE: nombreModalidad

                })

            });

            setEditandoId(null); // Limpiamos el estado de edición
            setIdOriginal(null); // Limpiamos el estado del ID original

        }

        else {

            // Si editandoId es null, hacemos un POST para crear un nuevo registro

            await fetch('/api/modalidades', {

                method: 'POST',

                headers: {

                    'Content-Type': 'application/json'

                },

                body: JSON.stringify({

                    ID_MODALIDAD: idModalidad,

                    MODALIDADCORTE: nombreModalidad

                })

            });

        }

        // Limpiamos los campos del formulario

        setIdModalidad('');

        setNombreModalidad('');

        fetchModalidades(); // Actualizamos la lista de modalidades

    };

    return (

        <div className={styles.container}>

            <h1>Gestión de Modalidades (CRUD)</h1>

            {/* Formulario para crear o actualizar modalidades */}

            <form
                onSubmit={guardarModalidad}
                className={styles.form}
            >

                <input
                    className={styles.input}
                    type="text"
                    placeholder="Código (Ej. 001)"
                    value={idModalidad}
                    onChange={(e) =>
                        setIdModalidad(e.target.value)
                    }
                    required
                />

                <input
                    className={styles.input}
                    type="text"
                    placeholder="Nombre (Ej. Presencial)"
                    value={nombreModalidad}
                    onChange={(e) =>
                        setNombreModalidad(e.target.value)
                    }
                    required
                />

                <button
                    type="submit"
                    className={styles.button}
                >

                    {
                        editandoId
                            ? 'Actualizar Modalidad'
                            : 'Crear Modalidad'
                    }

                </button>

            </form>

            {/* Lista donde se dibujan los registros leidos en la BD */}

            <>

                {/* Validamos que modalidades sea un array y tenga elementos antes de mapearlo */}

                {Array.isArray(modalidades) ? (

                    modalidades.map((mod) => (

                        <div
                            key={mod.ID_MODALIDAD}
                            className={styles.card}
                        >

                            <strong>

                                Código: {mod.ID_MODALIDAD}

                            </strong>

                            {' - '}

                            {mod.MODALIDADCORTE}

                            <button
                                className={styles.button}
                                onClick={() =>
                                    prepararEdicion(mod)
                                }
                            >

                                Editar

                            </button>

                            <button
                                className={`${styles.button} ${styles.buttonDelete}`}
                                onClick={() =>
                                    borrarModalidad(
                                        mod.ID_MODALIDAD
                                    )
                                }
                            >

                                Borrar

                            </button>

                        </div>

                    ))

                ) : (

                    // Si no hay localidades, mostramos un mensaje

                    <p>

                        Cargando datos o hubo un error de conexión con la base de datos...

                    </p>

                )}

            </>

        </div>

    );

}