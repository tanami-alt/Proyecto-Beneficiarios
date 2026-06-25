import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {

  const opciones = [

    {
      nombre: "Localidades",
      ruta: "/localidades",
      icono: "📍"
    },

    {
      nombre: "Modalidades",
      ruta: "/modalidades",
      icono: "🎓"
    },

    {
      nombre: "Etnias",
      ruta: "/etnias",
      icono: "🌎"
    },

    {
      nombre: "Universidades",
      ruta: "/universidades",
      icono: "🏛️"
    }

  ];

  return (

    <div className={styles.container}>

      <h1>
        Sistema Beneficiarios
      </h1>

      <p>
        Selecciona el módulo que deseas administrar
      </p>

      <div className={styles.grid}>

        {
          opciones.map((opcion) => (

            <Link
              key={opcion.ruta}
              href={opcion.ruta}
              className={styles.card}
            >

              <div className={styles.icon}>

                {opcion.icono}

              </div>

              <h2>

                {opcion.nombre}

              </h2>

            </Link>

          ))
        }

      </div>

    </div>

  );

}