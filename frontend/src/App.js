import IconicsLanding from "./contact";
import "./App.css";

import image from './assets/Image.png'
import vector from './assets/Vector.png'
import vector2 from './assets/Vector1.png'
import vector3 from './assets/Vector2.png'
import group from './assets/Group 2.png'
import team1 from './assets/Team Image.png'
import team2 from './assets/HdryNw7v0khXLetmF5nsRgVkXI.jpg.png'
import team3 from './assets/team3.jpg.png'
import images from './assets/Images.png'
import play from './assets/Container1.png'
import apple from './assets/Container.png'
import window from './assets/Container2.png'
import global from './assets/Container3.png'
import logo from './assets/Group 3.png'


export default function IconicLanding() {
  return (
    <div className="page">
      <div className="page2">
     
      <header className="navbar">
        <div className="logo"><img src={logo}/></div>

        <nav className="menu">
          <a>Home</a>
          <a>About</a>
          <a>Features</a>
          <a>Roadmap</a>
          <a>FAQ</a>
          <a>Insights</a>
        </nav>

        <button className="btn primary">Try it now</button>
      </header>


      <section className="hero">
        <div className="hero-text">
          <p className="tag">A NEW SMART BLOCK CHAIN</p>

          <h1>
            Investing in <br />
            thing backed <br />
            by products
          </h1>

          <div className="hero-buttons">
            <button className="btn primary">Whitepaper</button>
            <button className="btn outline">Purchase Token</button>
          </div>
        </div>


        <div className="hero-image">
          <img
            src={image}
            alt="3D Token"
          />
        </div>
      </section>
      </div>

      <section className="sales">


        <div className="sales-card">
          <h3>Token sales progress</h3>

          <div className="sale-row">
            <span>Total coin</span>
            <span>3,000,000</span>
          </div>

          <div className="sale-row">
            <span>Raised</span>
            <span>173,500</span>
          </div>

          <div className="sale-row small">
            <span>Soft cap</span>
            <span>120,000</span>
          </div>

          <div className="sale-row small">
            <span>Hard cap</span>
            <span>2,500,000</span>
          </div>

          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>

          <div className="timer">48 : 15 : 57 : 30</div>

          <button className="btn primary full">
            Register & Buy Token
          </button>
        </div>


        <div className="sales-card">
          <h3>Sales information</h3>

          <div className="sale-row">
            <span>Public sale start</span>
            <span>January 01, 2025</span>
          </div>

          <div className="sale-row">
            <span>Sales end</span>
            <span>December 30, 2026</span>
          </div>

          <div className="sale-row">
            <span>Total supply</span>
            <span>4,000,000</span>
          </div>

          <div className="sale-row">
            <span>Accepted</span>
            <span className="highlight">ETH, BTC, USDT</span>
          </div>
        </div>

      </section>



      <section className="core-features">
        <h2>Core features of Iconic</h2>

        <div className="feature-cards">
          <div className="feature-box">
            <img src={vector} />
            <h4>Lower transaction fee</h4>
            <p>
              A decentralized all-in-one platform accessible to consumers & brands
              with lower transaction fees & operational costs.
            </p>
          </div>

          <div className="feature-box">
            <img src={vector2} />
            <h4>C2C transactions</h4>
            <p>
              C2C transactions involve direct exchanges of goods or services between
              consumers, usually via online platforms.
            </p>
          </div>

          <div className="feature-box">
            <img src={vector3} />
            <h4>Secure & flexibility</h4>
            <p>
              Our site provides secure encryption and flexible, customizable options
              for a safe, personalized experience.
            </p>
          </div>
        </div>
      </section>



      <section className="brands">
        <p className="brand-title">SUPPORTED BY GLOBAL BRANDS</p>

        <div className="brand-logos">
          <span className="logo">logoipsum</span>
          <span className="logo">Logoipsum</span>
          <span className="logo">logoipsum</span>
          <span className="logo box">LOGO IPSUM</span>
          <span className="logo">Logoipsum</span>
          <span className="logo">Logoipsum</span>
        </div>

        <p className="brand-title bottom">SUPPORTED BY GLOBAL BRANDS</p>
      </section>


      <section className="roadmap">
        <div className="roadmap-left">
          <span className="roadmap-tag">ROADMAP</span>
          <h2>
            Timeline about details <br />
            funding & development <br />
            goals.
          </h2>

          <img
            src={group}
            alt="3D Core"
          />
        </div>

        <div className="roadmap-right">
          <div className="timeline">
            <div className="event">
              <span>JANUARY 01, 2025</span>
              <p>Creation of the idea of iconic project</p>
            </div>

            <div className="event">
              <span>JANUARY 21, 2025</span>
              <p>Start of ICO project worldwide</p>
            </div>

            <div className="event">
              <span>JANUARY 21, 2025</span>
              <p>Launch of the tutorial and resource</p>
            </div>

            <div className="event">
              <span>JANUARY 21, 2025</span>
              <p>Launch of iconic mobile version (iOS)</p>
            </div>
          </div>
        </div>
      </section>

      <section className="team">
        <h2>Meet with our avengers</h2>

        <div className="team-grid">

          <div className="team-card">
            <img
              src={team1}
              alt="Founder"
            />
            <span className="role">FOUNDER</span>
            <h4>Javier C. Emerson</h4>
            <div className="socials">
              <span>●</span>
              <span>●</span>
            </div>
          </div>

          <div className="team-card">
            <img
              src={team2}
              alt="CEO"
            />
            <span className="role">CEO</span>
            <h4>Diego H. Redmond</h4>
            <div className="socials">
              <span>●</span>
              <span>●</span>
            </div>
          </div>

          <div className="team-card">
            <img
              src={team3}
              alt="Advisor"
            />
            <span className="role">HEAD ADVISOR</span>
            <h4>Julian T. Beaumont</h4>
            <div className="socials">
              <span>●</span>
              <span>●</span>
            </div>
          </div>

        </div>
      </section>


      <section className="allocation">
        <div className="allocation-top">
          <div className="allocation-img">
            <img
              src={images}
              alt="3D Object"
            />
          </div>

          <div className="allocation-info">
            <span className="tag">SUMMARY OF ICO</span>
            <h2>Token allocation summary</h2>

            <div className="alloc-row">
              <span>Token Offer</span>
              <span className="blue">46,000,000</span>
            </div>
            <div className="line"><span style={{ width: "60%" }}></span></div>

            <div className="alloc-row">
              <span>UTO Bounties</span>
              <span className="blue">11,500,000</span>
            </div>
            <div className="line"><span style={{ width: "35%" }}></span></div>

            <div className="alloc-row">
              <span>UTO Community Reserve</span>
              <span className="blue">423,000,000</span>
            </div>
            <div className="line"><span style={{ width: "80%" }}></span></div>

            <div className="alloc-row">
              <span>UTO Community Building</span>
              <span className="blue">23,000,000</span>
            </div>
            <div className="line"><span style={{ width: "40%" }}></span></div>
          </div>
        </div>


        <div className="bonus">
          <div className="bonus-card">
            <span>PRE-SALES</span>
            <h3>25%</h3>
            <p>EARLY-BONUS</p>
          </div>

          <div className="bonus-card">
            <span>ICO SALES-WEEK 1</span>
            <h3>15%</h3>
            <p>EARLY-BONUS</p>
          </div>

          <div className="bonus-card">
            <span>ICO SALES-WEEK 2</span>
            <h3>1%</h3>
            <p>EARLY-BONUS</p>
          </div>
        </div>

        <button className="btn primary center-btn">
          Purchase now
        </button>
      </section>


      <section className="platform-faq">
        <div className="platform">
          <span className="tag">AVAILABLE PLATFORM</span>
          <h2>Our Iconic is available in multi-device</h2>
          <p>
            Try it now for free on iOS, Android, PC, Web – whatever your
            flavor, we've got you covered.
          </p>

          <div className="platform-icons">
            <div className="allocati-img">
              <img
                src={apple}
                alt="3D Object"
              />
               <img
                src={play}
                alt="3D Object"
              />
              <img
                src={window}
                alt="3D Object"
              />
              <img
                src={global}
                alt="3D Object"
              />
            </div>
          </div>
        </div>

        <div className="faq">
          <div className="faq-item active">
            <h4>How does blockchain ensure transaction security?</h4>
            <p>
              Once a transaction is recorded in a block and added to the
              blockchain, it cannot be altered without consensus.
            </p>
          </div>

          <div className="faq-item">
            <h4>How do you store cryptocurrencies securely?</h4>
          </div>

          <div className="faq-item">
            <h4>How does blockchain ensure transaction security?</h4>
          </div>

          <div className="faq-item">
            <h4>How does blockchain ensure transaction security?</h4>
          </div>
        </div>
      </section>


      <section >
        <IconicsLanding/>
      </section>
    </div>
  );
}
