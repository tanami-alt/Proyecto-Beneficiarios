'use client' // Indica que este archivo es un componente de React que se ejecuta en el cliente

import { useState, useEffect } from 'react';
import styles from './styles.module.css'; // Importamos los estilos CSS para esta vista

export default function EtniasCrud() {

    // Variables de estado para guardar la informacion en la pantalla
    const [etnias, setEtnias] = useState([]);
    const [idEtnia, setIdEtnia] = useState('');
    const [nombreEtnia, setNombreEtnia] = useState('');

    // Variables de estado
    const [editandoId, setEditandoId] = useState(null);  // Guarda el ID del registro que estamos editando
    const [idOriginal, setIdOriginal] = useState(null);

    // Funcion que se ejecuta sola al abrir la pagina y pide todos los datos (READ)
    const fetchEtnias = async () => {

        const res = await fetch('/api/etnias'); // Llamamos a la API para obtener todas las etnias

        const data = await res.json(); // Convertimos la respuesta a JSON

        setEtnias(data); // Guardamos los datos en la variable de estado

    };

    // useEffect hace que la funcion fetchEtnias se ejecute una sola vez al abrir la pagina
    useEffect(() => {

        fetchEtnias(); // Llamamos a la funcion para obtener los datos

    }, []); // El array vacio indica que solo se ejecuta una vez al montar el componente

    // Funcion para borrar un registro (DELETE)
    const borrarEtnia = async (id) => {

        await fetch(`/api/etnias/${id}`, {

            method: 'DELETE'

        }); // Llamamos a la API para borrar la etnia

        fetchEtnias(); // Actualizamos la lista de etnias

    };

    const prepararEdicion = (etn) => {

        setIdOriginal(etn.ETNIA_ID);

        setIdEtnia(etn.ETNIA_ID); // Guardamos el Id_Etnia en la variable de estado

        setNombreEtnia(etn.GRUPO_ETNICO); // Guardamos el nombre de la etnia en la variable de estado
 
        setEditandoId(true);

    };

    //Funcion modificada para guardar ( Sirve para crear y actualizar registros )

    const guardarEtnia = async (e) => {

        e.preventDefault(); // Evitamos que la pagina se recargue al enviar el formulario

        if (editandoId) {

            // Si editandoId tiene un valor, hacemos un PUT para actualizar el registro existente

            await fetch(`/api/etnias/${idOriginal}`, {

                method: 'PUT',

                headers: {

                    'Content-Type': 'application/json'

                },

                body: JSON.stringify({

                    ETNIA_ID: idEtnia,

                    GRUPO_ETNICO: nombreEtnia

                })

            });

            setEditandoId(null); // Limpiamos el estado de edición
            setIdOriginal(null); // Limpiamos el estado del ID original

        }

        else {

            // Si editandoId es null, hacemos un POST para crear un nuevo registro

            await fetch('/api/etnias', {

                method: 'POST',

                headers: {

                    'Content-Type': 'application/json'

                },

                body: JSON.stringify({

                    ETNIA_ID: idEtnia,

                    GRUPO_ETNICO: nombreEtnia

                })

            });

        }

        // Limpiamos los campos del formulario

        setIdEtnia('');

        setNombreEtnia('');

        fetchEtnias(); // Actualizamos la lista de etnias

    };

    return (

        <div className={styles.container}>

            <h1>Gestión de Etnias (CRUD)</h1>

            {/* Formulario para crear o actualizar etnias */}

            <form
                onSubmit={guardarEtnia}
                className={styles.form}
            >

                <input
                    className={styles.input}
                    type="text"
                    placeholder="Código (Ej. 1)"
                    value={idEtnia}
                    onChange={(e) =>
                        setIdEtnia(e.target.value)
                    }
                    required
                />

                <input
                    className={styles.input}
                    type="text"
                    placeholder="Nombre (Ej. Indígena)"
                    value={nombreEtnia}
                    onChange={(e) =>
                        setNombreEtnia(e.target.value)
                    }
                    required
                />

                <button
                    type="submit"
                    className={styles.button}
                >

                    {
                        editandoId
                            ? 'Actualizar Etnia'
                            : 'Crear Etnia'
                    }

                </button>

            </form>

            {/* Lista donde se dibujan los registros leidos en la BD */}

            <>

                {/* Validamos que etnias sea un array y tenga elementos antes de mapearlo */}

                {Array.isArray(etnias) ? (

                    etnias.map((etn) => (

                        <div
                            key={etn.ETNIA_ID}
                            className={styles.card}
                        >

                            <strong>

                                Código: {etn.ETNIA_ID}

                            </strong>

                            {' - '}

                            {etn.GRUPO_ETNICO}

                            <button
                                className={styles.button}
                                onClick={() =>
                                    prepararEdicion(etn)
                                }
                            >

                                Editar

                            </button>

                            <button
                                className={`${styles.button} ${styles.buttonDelete}`}
                                onClick={() =>
                                    borrarEtnia(
                                        etn.ETNIA_ID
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