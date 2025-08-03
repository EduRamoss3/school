import React from 'react';
import './styles.css';
import { Link } from 'react-router-dom';
import { FiEdit, FiXCircle, FiUserX } from 'react-icons/fi';

export default function Alunos() {
    return (
        <div className='aluno-container'>
            <header>
                <div>
                    <span>Bem vindo, <strong> Eduardo!</strong></span>
                </div>
                <div className='button'>
                    <Link className='button' to={"aluno/novo"}>Novo aluno</Link>
                </div>
                <button type='button'>
                    <FiXCircle size={35} color="#17202a" className='btn' />
                </button>
            </header>
            <form>
                <input type='text' placeholder='Nome'></input>
                <button type='button' className='button'>
                    Filtrar aluno por nome
                </button>
            </form>
            <h1>Relação de alunos</h1>
            <ul>
                <li>
                    <div className='card'>
                        <b>Nome:</b>Paulo<br></br>
                        <b>Email:</b>paulo@email.com<br></br>
                        <b>Idade:</b>22<br></br>
                        <button type='button'>
                            <FiEdit size={25} color='#17202a'></FiEdit>
                        </button>
                        <button type='button'>
                            <FiUserX size={25} color='#17202a'></FiUserX>
                        </button>
                    </div>
                </li>
                <li>
                    <div className='card'>
                        <b>Nome:</b>Paulo<br></br>
                        <b>Email:</b>paulo@email.com<br></br>
                        <b>Idade:</b>22<br></br>
                        <button type='button'>
                            <FiEdit size={25} color='#17202a'></FiEdit>
                        </button>
                        <button type='button'>
                            <FiUserX size={25} color='#17202a'></FiUserX>
                        </button>
                    </div>
                </li>
                <li>
                    <div className='card'>
                        <b>Nome:</b>Paulo<br></br>
                        <b>Email:</b>paulo@email.com<br></br>
                        <b>Idade:</b>22<br></br>
                        <button type='button'>
                            <FiEdit size={25} color='#17202a'></FiEdit>
                        </button>
                        <button type='button'>
                            <FiUserX size={25} color='#17202a'></FiUserX>
                        </button>
                    </div>
                </li>
                <li>
                    <div className='card'>
                        <b>Nome:</b>Paulo<br></br>
                        <b>Email:</b>paulo@email.com<br></br>
                        <b>Idade:</b>22<br></br>
                        <button type='button'>
                            <FiEdit size={25} color='#17202a'></FiEdit>
                        </button>
                        <button type='button'>
                            <FiUserX size={25} color='#17202a'></FiUserX>
                        </button>
                    </div>
                </li>
            </ul>
        </div>
    );

};