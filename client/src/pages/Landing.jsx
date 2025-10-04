import React from 'react'
import styled from 'styled-components';
import Wrapper from '../assets/wrappers/LandingPage';
import { Link } from 'react-router-dom';
import main from '../assets/images/main.svg'
import { Logo } from '../components';

const Landing = () => {
  return (
    <Wrapper>
    <nav>
     <Logo/>
    </nav>
    <div className="container">
      <div className="info">
        <h1>job <span>tracking </span>app</h1>
        <p>
          jyufhvhfhf
        </p>
        <Link to='/register' className='btn register-link'>Register</Link>
        <Link to='/login' className='btn'>Login/demo user</Link>
      </div>
      <img src={main} alt='job hunt' className='img main-img' />
    </div>
    </Wrapper>
  )
}
;

export default Landing
