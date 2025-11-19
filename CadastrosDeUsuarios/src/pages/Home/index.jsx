
import { useEffect , useState,useRef} from 'react'
import Trash from '../../assets/trash.svg'
import api from '../../services/api'
import './style.css'

function Home() {

  const [users, setUsers] = useState([]); // Estado para armazenar os usuários
  const inputNameRef = useRef();
  const inputAgeRef = useRef();
  const inputEmailRef = useRef();

  async function getUsers() {
    const response = await api.get('/usuarios');
    setUsers(response.data); // <-- aqui está o dado de verdade
    console.log(users)
  }

  async function createUser() {
    const name = inputNameRef.current.value;
    const age = inputAgeRef.current.value;
    const email = inputEmailRef.current.value;

    const response = await api.post('/usuarios', {
      name: name,
      age: age,
      email: email
    });


    getUsers(); // Atualiza a lista de usuários após a criação
  } 

  async function deletaUsuario(id) {
    await api.delete(`/usuarios/${id}`);
    getUsers(); // Atualiza a lista de usuários após a exclusão
  } 

  /* Quando abrir o site ele já vai sempre puxar as informações do banco */
  useEffect(() => {
    getUsers();
  }, []);


  return (
    // Formulario de cadastro de usuários
    <div className='container'>
      <form className='formularioCadastro'>
        <h1>Cadastro de Usuários</h1>
        <input className='inputsCadastro' name='nome' type='text' ref={inputNameRef}></input>
        <input className='inputsCadastro' id='age' name='idade' type='number' min={0} ref={inputAgeRef}></input>
        <input className='inputsCadastro' name='e-mail' type='email' ref={inputEmailRef}></input>
        <button id='btnCadastro' type='button' onClick={createUser}>Cadastrar</button>
      </form>


      {users.map((user) => (
        <div key={user.id} className='containerUsrCadastrado'>
          <div>
            <p id='name'><span className='userCadastrado'>Nome..: </span>{user.name}</p>
            <p id='age'> <span className='userCadastrado'>Idade..: </span>{user.age}</p>
            <p id='mail'><span className='userCadastrado'>E-mail.: </span>{user.email}</p>
          </div>
          <button className='btn_Id' onClick={() => deletaUsuario(user.id)}>
            <img className='lixeira' src={Trash} alt="Lixeira" />
          </button>
        </div>
      ))

      }

    </div>
  )
}
export default Home
