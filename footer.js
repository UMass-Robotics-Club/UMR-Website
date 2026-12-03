// UMass Robotics Club: shared site footer
// Edit the footer here. Every page loads this file and fills in its
// empty <footer class="site-footer"></footer> placeholder.

const footerHTML = `
<div class="container">
  <div class="footer-top">
    <div class="footer-brand">
      <img src="assets/brand/logo-dropout.png" alt="UMass Robotics Club">
      <p>Building the future, one robot at a time. <br> A registered student organization at UMass Amherst.</p>
    </div>
    <div class="footer-cols">
      <nav class="footer-col" aria-label="Footer">
        <h2>Explore</h2>
        <a href="about.html">Teams</a>
        <a href="executive-board.html">Leadership</a>
        <a href="fundraising.html">Support Us</a>
        <a href="contact-us.html">Contact</a>
      </nav>
      <div class="footer-col">
        <h2>Connect</h2>
        <a href="https://discord.gg/dqSUyxUDCH" target="_blank" rel="noopener">Discord</a>
        <a href="https://instagram.com/umassrobotics" target="_blank" rel="noopener">Instagram</a>
        <a href="https://linkedin.com/company/umass-robotics-club" target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://campuspulse.org/organization/umass-robotics-club" target="_blank" rel="noopener">Campus Pulse</a>
      </div>
      <div class="footer-col">
        <h2>Email</h2>
        <a href="mailto:umr-rso@umass.edu">umr-rso@umass.edu</a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2026 UMass Robotics Club · University of Massachusetts Amherst</p>
  </div>
</div>
`;

document.querySelectorAll('footer.site-footer').forEach((footer) => {
  footer.innerHTML = footerHTML;
});
