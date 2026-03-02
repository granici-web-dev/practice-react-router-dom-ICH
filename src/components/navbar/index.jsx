import navbar from '../../data/navbar';
import { NavLink } from 'react-router-dom';
import styles from './styles.module.css'

function Navbar() {
  return <ul className={styles.navbar}>
    {navbar.map((item) => {
      return (
        <li key={item.title}>
          <NavLink 
          to={item.path}
          className={({isActive}) => (isActive ? styles.activeLink : styles.link)}
          >
            {item.title}
          </NavLink>
        </li>
      );
    })}
  </ul>
}

export default Navbar;