import Card from "../components/Card"

const Students = () => {
  return (
    <>
      <h2>Alumnos</h2>

      <Card>
        <input
          type="text"
          placeholder="Buscar por matrícula o nombre"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <table width="100%">
          <thead>
            <tr>
              <th>Matrícula</th>
              <th>Nombre</th>
              <th>Grupo</th>
              <th>Turno</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>202400123</td>
              <td>Juan Pérez</td>
              <td>3°A</td>
              <td>Matutino</td>
              <td className="status present">Activo</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </>
  )
}

export default Students
