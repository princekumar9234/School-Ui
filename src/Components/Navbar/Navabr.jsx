import React from 'react'
import styles from  './Navbar.module.css';
import 'remixicon/fonts/remixicon.css'

const Navabr = () => {
  return (
    <div>
       <nav className={styles.nav}>
      <div className={styles.nav1}>
        <img
          src="https://dfdx9u0psdezh.cloudfront.net/logos/full-logo.webp"
          alt=""
        />
      </div>
      <div className={styles.nav2}>
        <h4>Home</h4>
        <h4>Courses</h4>
         <h4>Cobort 2.0 </h4>
        <h4>Request callback</h4>
        <h4>Classroom</h4>
        <h4><i className="ri-notification-line"></i></h4>
      </div>
      <div className={styles.nav3}>
        <h4><i className="ri-phone-line"></i></h4>
        <h4><i className="ri-notification-line"></i></h4>
        <h4><i className="ri-menu-fill"></i></h4>
      </div>
    </nav>
    </div>
  )
}

export default Navabr
