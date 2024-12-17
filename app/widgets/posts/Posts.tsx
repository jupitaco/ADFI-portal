import React from "react";
import style from "./Posts.module.scss";

const Posts = () => {
  return (
    <>
      <div className={style.container}>
        <div className={style.content}>
          <div className={style.top}>
            <div className={style.title}>
              <h2>Stay updated with ADFI blog posts </h2>
              <p>
                Discover insights and updates on digital financial inclusion
                across Africa
              </p>
            </div>
          </div>
          <div className={style.grid}>
            <div className={style.singleGrid}>
              <span>30 Jan 2024</span>
              <h3>
                INSIGHTS: Investing in innovative research approaches to
                underst...
              </h3>
              <div className={style.gridTxt}>
                <p>
                  Like many of women across Africa, Judith Laokwali, from the
                  Kano region in Northern Nigeria, runs he...
                </p>
              </div>
              <div className={style.gridBtm}>
                <button>Wade Warren</button>
              </div>
            </div>
            <div className={style.singleGrid}>
              <span>21 Dec 2023</span>
              <h3>
                INSIGHTS: Harmonising gender mainstreaming in digital finance...
              </h3>
              <div className={style.gridTxt}>
                <p>
                  Africa has a gender-inclusion gap of 12% as compared to the
                  global average of 4%, accordi...
                </p>
              </div>
              <div className={style.gridBtm}>
                <button>Khalila A. A. Salim</button>
              </div>
            </div>
            <div className={style.singleGrid}>
              <span>24 Mar 2023</span>
              <h3>
                ADFI PERSPECTIVE: Overcoming barriers to African women’s acce...
              </h3>
              <div className={style.gridTxt}>
                <p>
                  Recent data shows the significant improvement in financial
                  inclusion across the world, with an increa...
                </p>
              </div>
              <div className={style.gridBtm}>
                <button>Sheila Okiro</button>
              </div>
            </div>
            <div className={style.singleGrid}>
              <span>24 Mar 2023</span>
              <h3>
                INSIGHTS: Addressing gender norms to improve African wome...
              </h3>
              <div className={style.gridTxt}>
                <p>
                  The expansion of digital financial services led by the
                  significant growth of mobile money has been ke...
                </p>
              </div>
              <div className={style.gridBtm}>
                <button>Nisha Singh </button>
              </div>
            </div>
          </div>
          <a
            className={`${style.viewBtn} `}
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.adfi.org/news-resources/blog"
          >
            <button>View more</button>
          </a>
        </div>
      </div>
    </>
  );
};

export default Posts;
