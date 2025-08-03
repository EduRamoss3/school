import React from 'react';
import './styles.css';

export default function Login(){
    return (
    <div className="login-container">
        <section className="form">
            <form>
                <h1>Login</h1>
                <div className="form-group">
                    <input type="email" placeholder="Email"></input>
                </div>
                <div className="form-group">
                    <input type='password' placeholder='Insira sua senha'></input>
                </div>
                <input type='submit' className='btn' value={'Login'}></input>
            </form>
        </section>
    </div>);
}