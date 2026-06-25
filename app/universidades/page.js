'use client' // Indica que este archivo es un componente de React que se ejecuta en el cliente

import { useState, useEffect } from 'react';
import styles from './styles.module.css'; // Importamos los estilos CSS para esta vista

export default function UniversidadesCrud() {

    // Variables de estado para guardar la informacion en la pantalla
    const [universidades, setUniversidades] = useState([]);
    const [idUniversidad, setIdUniversidad] = useState('');
    const [nombreUniversidad, setNombreUniversidad] = useState('');

    // Variables de estado
    const [editandoId, setEditandoId] = useState(null);
    const [idOriginal, setIdOriginal] = useState(null);

    // Funcion que se ejecuta sola al abrir la pagina y pide todos los datos (READ)
    const fetchUniversidades = async () => {

        const res =
            await fetch('/api/universidades');

        const data =
            await res.json();

        setUniversidades(data);

    };

    useEffect(() => {

        fetchUniversidades();

    }, []);

    // Funcion para borrar un registro (DELETE)
    const borrarUniversidad = async (id) => {

        await fetch(
            `/api/universidades/${id}`,
            {
                method:
                    'DELETE'
            }
        );

        fetchUniversidades();

    };

    const prepararEdicion = (uni) => {

        setIdOriginal(
            uni.CODIGO_SNIES
        );

        setIdUniversidad(
            uni.CODIGO_SNIES
        );

        setNombreUniversidad(
            uni.NOMBRE_INSTITUCION
        );

        setEditandoId(true);

    };

    //Funcion modificada para guardar
    const guardarUniversidad = async (e) => {

        e.preventDefault();

        if (editandoId) {

            await fetch(
                `/api/universidades/${idOriginal}`,
                {

                    method:
                        'PUT',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body:
                        JSON.stringify({

                            CODIGO_SNIES:
                                idUniversidad,

                            NOMBRE_INSTITUCION:
                                nombreUniversidad

                        })

                }
            );

            setEditandoId(null);

            setIdOriginal(null);

        }

        else {

            await fetch(
                '/api/universidades',
                {

                    method:
                        'POST',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body:
                        JSON.stringify({

                            CODIGO_SNIES:
                                idUniversidad,

                            NOMBRE_INSTITUCION:
                                nombreUniversidad

                        })

                }
            );

        }

        setIdUniversidad('');

        setNombreUniversidad('');

        fetchUniversidades();

    };

    return (

        <div className={styles.container}>

            <h1>
                Gestión de Universidades (CRUD)
            </h1>

            <form
                onSubmit={guardarUniversidad}
                className={styles.form}
            >

                <input
                    className={styles.input}
                    type="text"
                    placeholder="Código (Ej. 1101)"
                    value={idUniversidad}
                    onChange={(e) =>
                        setIdUniversidad(
                            e.target.value
                        )
                    }
                    required
                />

                <input
                    className={styles.input}
                    type="text"
                    placeholder="Nombre Universidad"
                    value={nombreUniversidad}
                    onChange={(e) =>
                        setNombreUniversidad(
                            e.target.value
                        )
                    }
                    required
                />

                <button
                    type="submit"
                    className={styles.button}
                >

                    {
                        editandoId
                            ? 'Actualizar Universidad'
                            : 'Crear Universidad'
                    }

                </button>

            </form>

            {Array.isArray(universidades) ? (

                universidades.map((uni) => (

                    <div
                        key={uni.CODIGO_SNIES}
                        className={styles.card}
                    >

                        <div>

                            <strong>

                                Código:
                                {' '}
                                {uni.CODIGO_SNIES}

                            </strong>

                            <br />

                            {uni.NOMBRE_INSTITUCION}

                        </div>

                        <div>

                            <button
                                className={styles.button}
                                onClick={() =>
                                    prepararEdicion(
                                        uni
                                    )
                                }
                            >

                                Editar

                            </button>

                            <button
                                className={`${styles.button} ${styles.buttonDelete}`}
                                onClick={() =>
                                    borrarUniversidad(
                                        uni.CODIGO_SNIES
                                    )
                                }
                            >

                                Borrar

                            </button>

                        </div>

                    </div>

                ))

            ) : (

                <p>

                    Cargando datos...

                </p>

            )}

        </div>

    );

}