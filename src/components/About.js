import React from 'react';

function About() {
  return (
    <section className="about">
      <h2 className="section-title" style={{ marginBottom: '30px' }}>About Me</h2>
      <div className="about-content">
        <div className="about-image">
          <img 
            src="https://via.placeholder.com/200x200/1a1a2e/ffffff?text=Avatar" 
            alt="Lernantino - Web Developer"
            className="avatar"
          />
        </div>
        <div className="about-text">
          <h3>Hi, I'm Lernantino</h3>
          <p>
            Helvetica put a bird on it church-key Blue Bottle banjo bespoke brunch Etsy authentic 
            Marfa quinoa typewriter plaid direct trade small batch wayfarers bicycle rights cliche 
            craft beer gastropub single-origin coffee Godard Carles you probably haven't heard of them 
            Irony pickled kitsch synth sriracha gentrify literally heirloom blog Truffaut paleo scenester.
          </p>
          <p>
            Echo Park sriracha Pinterest vegan biodiesel 90's irony iPhone Kickstarter Carles crucifix 
            kitsch narwhal dreamcatcher pickled trust fund selvage art party letterpress Tumblr post-ironic 
            kogi Thundercats Tonx Brooklyn Pitchfork Odd Future authentic normcore freegan leggings Schlitz 
            chambray organic tousled retro fap squid street art church-key fashion axe Wes Anderson bespoke 
            whatever gentrify banh mi you probably haven't heard of them American Apparel next level pug ugh.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;