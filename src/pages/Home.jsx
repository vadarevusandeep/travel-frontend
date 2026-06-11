import { Link } from "react-router-dom";

function Home() {
  const destinations = [
    {
      name: "Paris",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    },
    {
      name: "Bali",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
    },
    {
      name: "Dubai",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    },
  ];

  return (
    <>
      <style>{`
      
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:'Segoe UI',sans-serif;
      }

      body{
        background:#050816;
      }

      .hero{
        min-height:100vh;
        position:relative;
        overflow:hidden;
        background:
        radial-gradient(circle at top left,#2563eb55,transparent 40%),
        radial-gradient(circle at bottom right,#06b6d455,transparent 40%),
        #050816;
      }

      .hero-content{
        min-height:100vh;
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;
        text-align:center;
        color:white;
        padding:20px;
        position:relative;
        z-index:2;
      }

      .hero h1{
        font-size:6rem;
        font-weight:900;
        line-height:1.1;
        animation:fadeUp 1s ease;
      }

      .gradient{
        background:linear-gradient(
        90deg,
        #60a5fa,
        #22d3ee,
        #a855f7
        );
        -webkit-background-clip:text;
        color:transparent;
      }

      .hero p{
        margin-top:20px;
        max-width:750px;
        color:#cbd5e1;
        font-size:1.2rem;
        line-height:1.8;
      }

      .buttons{
        margin-top:40px;
        display:flex;
        gap:20px;
        flex-wrap:wrap;
      }

      .btn{
        padding:15px 35px;
        border-radius:50px;
        text-decoration:none;
        font-weight:700;
        transition:.4s;
      }

      .btn-primary{
        background:linear-gradient(135deg,#3b82f6,#06b6d4);
        color:white;
      }

      .btn-primary:hover{
        transform:translateY(-5px);
      }

      .btn-secondary{
        border:1px solid #334155;
        color:white;
        backdrop-filter:blur(10px);
      }

      .btn-secondary:hover{
        background:#ffffff15;
      }

      .orb{
        position:absolute;
        border-radius:50%;
        filter:blur(80px);
      }

      .orb1{
        width:350px;
        height:350px;
        background:#2563eb;
        top:-80px;
        left:-80px;
        animation:float 8s infinite;
      }

      .orb2{
        width:300px;
        height:300px;
        background:#7c3aed;
        bottom:-80px;
        right:-80px;
        animation:float 10s infinite;
      }

      .glass-card{
        position:absolute;
        backdrop-filter:blur(20px);
        background:rgba(255,255,255,.08);
        border:1px solid rgba(255,255,255,.1);
        border-radius:20px;
        padding:20px;
        color:white;
      }

      .card1{
        left:5%;
        top:25%;
      }

      .card2{
        right:5%;
        top:55%;
      }

      .destinations{
        padding:100px 10%;
        background:#0f172a;
        color:white;
      }

      .title{
        text-align:center;
        font-size:3rem;
        margin-bottom:50px;
      }

      .grid{
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
        gap:30px;
      }

      .card{
        overflow:hidden;
        border-radius:20px;
        background:#111827;
        transition:.5s;
      }

      .card:hover{
        transform:translateY(-12px);
      }

      .card img{
        width:100%;
        height:250px;
        object-fit:cover;
      }

      .card h3{
        padding:20px;
      }

      .stats{
        padding:100px 10%;
        display:flex;
        justify-content:center;
        gap:80px;
        flex-wrap:wrap;
        background:#050816;
        color:white;
      }

      .stat{
        text-align:center;
      }

      .stat h2{
        font-size:4rem;
        color:#38bdf8;
      }

      .stat p{
        color:#94a3b8;
      }

      @keyframes float{
        50%{
          transform:translateY(-40px);
        }
      }

      @keyframes fadeUp{
        from{
          opacity:0;
          transform:translateY(50px);
        }
        to{
          opacity:1;
          transform:translateY(0);
        }
      }

      @media(max-width:768px){
        .hero h1{
          font-size:3.5rem;
        }

        .glass-card{
          display:none;
        }
      }
      `}</style>

      <section className="hero">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>

        <div className="glass-card card1">
          ✈️ 500+ Destinations
        </div>

        <div className="glass-card card2">
          🌎 Trusted by Travelers
        </div>

        <div className="hero-content">
          <h1>
            Explore The
            <br />
            <span className="gradient">World Beyond Limits</span>
          </h1>

          <p>
            Discover hidden gems, iconic landmarks, and unforgettable
            adventures with Travel Explorer.
          </p>

          <div className="buttons">
            <Link to="/destinations" className="btn btn-primary">
              Start Exploring
            </Link>

            <Link to="/favorites" className="btn btn-secondary">
              Favorites
            </Link>
          </div>
        </div>
      </section>

      <section className="destinations">
        <h2 className="title">Popular Destinations</h2>

        <div className="grid">
          {destinations.map((d) => (
            <div className="card" key={d.name}>
              <img src={d.image} alt={d.name} />
              <h3>{d.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <h2>500+</h2>
          <p>Destinations</p>
        </div>

        <div className="stat">
          <h2>50K+</h2>
          <p>Travelers</p>
        </div>

        <div className="stat">
          <h2>120+</h2>
          <p>Countries</p>
        </div>
      </section>
    </>
  );
}

export default Home;
