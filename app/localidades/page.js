'use client' // Indica que este archivo es un componente de React que se ejecuta en el cliente

import { useState, useEffect } from 'react';
import styles from './styles.module.css'; // Importamos los estilos CSS para esta vista

export default function LocalidadesCrud() {

    // Variables de estado para guardar la informacion en la pantalla
    const [localidades, setLocalidades] = useState([]);
    const [idLocalidad, setIdLocalidad] = useState('');
    const [nombreLocalidad, setNombreLocalidad] = useState('');

    // Variables de estado
    const [editandoId, setEditandoId] = useState(null);  // Guarda el ID del registro que estamos editando
    const [idOriginal, setIdOriginal] = useState(null);

    // Funcion que se ejecuta sola al abrir la pagina y pide todos los datos (READ)
    const fetchLocalidades = async () => {

        const res = await fetch('/api/localidades'); // Llamamos a la API para obtener todas las localidades

        const data = await res.json(); // Convertimos la respuesta a JSON

        setLocalidades(data); // Guardamos los datos en la variable de estado

    };

    // useEffect hace que la funcion fetchLocalidades se ejecute una sola vez al abrir la pagina
    useEffect(() => {

        fetchLocalidades(); // Llamamos a la funcion para obtener los datos

    }, []); // El array vacio indica que solo se ejecuta una vez al montar el componente

    // Funcion para borrar un registro (DELETE)
    const borrarLocalidad = async (id) => {

        await fetch(`/api/localidades/${id}`, {

            method: 'DELETE'

        }); // Llamamos a la API para borrar la localidad

        fetchLocalidades(); // Actualizamos la lista de localidades

    };

    const prepararEdicion = (loc) => {

        setIdOriginal(loc.Id_Localidad);

        setIdLocalidad(loc.Id_Localidad); // Guardamos el Id_Localidad en la variable de estado

        setNombreLocalidad(loc.Localidad); // Guardamos el nombre de la localidad en la variable de estado
 
        setEditandoId(true);

    };

    //Funcion modificada para guardar ( Sirve para crear y actualizar registros )

    const guardarLocalidad = async (e) => {

        e.preventDefault(); // Evitamos que la pagina se recargue al enviar el formulario

        if (editandoId) {

            // Si editandoId tiene un valor, hacemos un PUT para actualizar el registro existente

            await fetch(`/api/localidades/${idOriginal}`, {

                method: 'PUT',

                headers: {

                    'Content-Type': 'application/json'

                },

                body: JSON.stringify({

                    Id_Localidad: idLocalidad,

                    Localidad: nombreLocalidad

                })

            });

            setEditandoId(null); // Limpiamos el estado de edición
            setIdOriginal(null); // Limpiamos el estado del ID original

        }

        else {

            // Si editandoId es null, hacemos un POST para crear un nuevo registro

            await fetch('/api/localidades', {

                method: 'POST',

                headers: {

                    'Content-Type': 'application/json'

                },

                body: JSON.stringify({

                    Id_Localidad: idLocalidad,

                    Localidad: nombreLocalidad

                })

            });

        }

        // Limpiamos los campos del formulario

        setIdLocalidad('');

        setNombreLocalidad('');

        fetchLocalidades(); // Actualizamos la lista de localidades

    };

    return (

        <div className={styles.container}>

            <h1>Gestión de Localidades (CRUD)</h1>

            {/* Formulario para crear o actualizar localidades */}

            <form
                onSubmit={guardarLocalidad}
                className={styles.form}
            >

                <input
                    className={styles.input}
                    type="text"
                    placeholder="Código (Ej. 001)"
                    value={idLocalidad}
                    onChange={(e) =>
                        setIdLocalidad(e.target.value)
                    }
                    required
                />

                <input
                    className={styles.input}
                    type="text"
                    placeholder="Nombre (Ej. Usaquén)"
                    value={nombreLocalidad}
                    onChange={(e) =>
                        setNombreLocalidad(e.target.value)
                    }
                    required
                />

                <button
                    type="submit"
                    className={styles.button}
                >

                    {
                        editandoId
                            ? 'Actualizar Localidad'
                            : 'Crear Localidad'
                    }

                </button>

            </form>

            {/* Lista donde se dibujan los registros leidos en la BD */}

            <>

                {/* Validamos que localidades sea un array y tenga elementos antes de mapearlo */}

                {Array.isArray(localidades) ? (

                    localidades.map((loc) => (

                        <div
                            key={loc.Id_Localidad}
                            className={styles.card}
                        >

                            <strong>

                                Código: {loc.Id_Localidad}

                            </strong>

                            {' - '}

                            {loc.Localidad}

                            <button
                                className={styles.button}
                                onClick={() =>
                                    prepararEdicion(loc)
                                }
                            >

                                Editar

                            </button>

                            <button
                                className={`${styles.button} ${styles.buttonDelete}`}
                                onClick={() =>
                                    borrarLocalidad(
                                        loc.Id_Localidad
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