import React from "react";
import style from "./Footer.module.scss";
import Image from "next/image";

import Logo from "./assets/logo.svg";
import Facebook from "./assets/facebook.svg";
import In from "./assets/in.svg";
import X from "./assets/x.svg";
import Tube from "./assets/tube.svg";
import Mail from "./assets/mail.svg";

const Footer = () => {
  const socials = [
    {
      src: Facebook,
      url: "",
    },
    {
      src: X,
      url: "",
    },
    {
      src: In,
      url: "",
    },
    {
      src: Tube,
      url: "",
    },
    {
      src: Mail,
      url: "",
    },
  ];
  return (
    <div className={style.container}>
      <div className={style.content}>
        <div className={style.footerTop}>
          <Image src={Logo} alt="Logo" />
          <div className={style.socials}>
            {socials.map((social) => (
              <div key={social.url} className={style.circle}>
                <a href={social.url} target="_blank" rel="noopener noreferrer">
                  <Image src={social.src} alt="social" />
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className={style.footerBody}>
          <div className={style.description}>
            <p>
              African Development Bank Group Tour B, Cité Administrative, 6th
              Floor Avenue Jean Paul II, Plateau Abidjan, Côte d’Ivoire
            </p>
            <h2 className="mt-12" style={{ color: "#9FA5A5" }}>
              Email
            </h2>
            <a
              href="mailto:adfi@afdb.org"
              rel="noopener noreferrer"
              className="underline"
            >
              adfi@afdb.org
            </a>
          </div>
          <div className={style.information}></div>
        </div>
        <div className={style.footerBottom}></div>
      </div>
    </div>
  );
};

export default Footer;
