import styles from './Footer.module.css';
import { FaInstagram } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { TbWorld } from "react-icons/tb";
const Footer = () =>{
  return (
    <footer className={styles.footer}>

  {/* Top Section */}
  <div className={styles.footerTop}>

    <div className={styles.footerColumn}>
      <h4>Support</h4>
      <p>Help Centre</p>
      <p>Get help with a safety issue</p>
      <p>AirCover</p>
      <p>Anti-discrimination</p>
      <p>Disability support</p>
      <p>Cancellation options</p>
      <p>Report neighbourhood concern</p>
    </div>

    <div className={styles.footerColumn}>
      <h4>Hosting</h4>
      <p>Airbnb your home</p>
      <p>Airbnb your experience</p>
      <p>Airbnb your service</p>
      <p>AirCover for Hosts</p>
      <p>Hosting resources</p>
      <p>Community forum</p>
      <p>Hosting responsibly</p>
      <p>Join a free hosting class</p>
      <p>Find a co-host</p>
      <p>Refer a host</p>
    </div>

    <div className={styles.footerColumn}>
      <h4>Airbnb</h4>
      <p>2026 Summer Release</p>
      <p>Newsroom</p>
      <p>Careers</p>
      <p>Investors</p>
      <p>Airbnb.org emergency stays</p>
    </div>

  </div>

  {/* Divider */}
  <hr />

  {/* Bottom Section */}
  <div className={styles.footerBottom}>

    <div className={styles.footerLeft}>
      © 2026 Airbnb, Inc. · Privacy · Terms · Company details
    </div>

    <div className={styles.footerRight}>
      <TbWorld style={{"font-size":"19px"}} />
      <span>English (IN)</span>
      <span>₹ INR</span>
      <span><FaFacebook/></span>
      <span><RiTwitterXFill/></span>
      <span><FaInstagram /></span>
    </div>

  </div>

</footer>)

};

export default Footer;