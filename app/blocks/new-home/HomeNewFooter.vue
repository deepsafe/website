<template>
  <div class="footer-container">
    <div class="section-content">
      <div class="join-us">
        <div class="title">
          // Join the Revolution
        </div>
      </div>
      <div class="links">
        <a href="#">Genesis Nodes</a>
        <span class="separator" />
        <a href="#">Docs</a>
        <span class="separator" />
        <a href="#">Brand</a>
      </div>
    </div>
    <div class="mt-[24px] section-content">
      <div class="description">
        Be part of the community that's building the future of cryptographic
        verification Social Media
      </div>
      <div class="community-button-container">
        <a
          href="https://discord.gg/DeepSafe"
          target="_blank"
          rel="noopener noreferrer"
          class="community-button"
        >
          Community
        </a>
        <div class="social-icons">
          <a
            href="https://x.com/DeepSafe"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <icon-twitter />
          </a>
          <a
            href="https://t.me/DeepSafe"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
          >
            <icon-telegram />
          </a>
        </div>
      </div>
    </div>
    <div class="logo-section">
      <FooterLogo class="w-full" />
    </div>
  </div>
</template>

<style scoped>
.footer-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 12px 20px;
  background: radial-gradient(circle at 50% 0%, #201a46 41%, #6f21ff 100%),
    #100c2c;
  border-top: 0.5px solid rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(27.18px);
  width: 100%;
  color: white;
}

.section-content {
  display: flex;
  justify-content: space-between;
  padding: 0 68px;
  width: 100%;
  gap: 24px;
}

.join-us {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 730px;
}

.title {
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 24px;
  line-height: 1.4;
}

.description {
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
  font-size: 16px;
  width: 400px;
  line-height: 1.4;
}

.community-button-container {
  display: flex;
  align-items: center;
  gap: 24px;
}

.social-icons {
  display: flex;
  gap: 16px;
}

.social-icons img {
  width: 32px;
  height: 32px;
}

.community-button {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  width: 280px;
  height: 48px;
  background: linear-gradient(0deg, #371e8c 0%, #7e54f1 100%);
  border: 0.5px solid;
  border-image-source: linear-gradient(
    0deg,
    #c1c1ff 0%,
    rgba(193, 193, 255, 0) 83%
  );
  border-radius: 40px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 1.5;
  color: white;
  cursor: pointer;
}

.links {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  width: 410px;
  height: 45px;
}

.links a {
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: white;
  text-decoration: none;
}

.separator {
  width: 3px;
  height: 3px;
  background-color: white;
  border-radius: 50%;
}

.logo-section {
  width: 100%;
  margin-top: 80px;
  display: flex;
  justify-content: center;
}

.logo-container {
  position: relative;
  width: 1416px; /* A container to hold the logo parts */
  height: 282px;
}

.logo-container img {
  position: absolute;
}

/*
  The positions below are derived from the Figma file's layout data,
  but may need some tweaking to get perfect alignment.
  (x, y) coordinates from Figma:
  part-1: (207.27, 56.48)
  part-2: (401.88, 56.48)
  part-3: (1240.69, 56.48)
  part-4: (1159.42, 0)
  part-5: (596.24, 57.28)
  part-6: (957.35, 57.28)
  part-7: (789.21, 20.67)
  part-8: (0, 6.33)
*/

.logo-part-1 {
  left: 14.6%;
  top: 20%;
}
.logo-part-2 {
  left: 28.4%;
  top: 20%;
}
.logo-part-3 {
  left: 87.6%;
  top: 20%;
}
.logo-part-4 {
  left: 81.9%;
  top: 0;
}
.logo-part-5 {
  left: 42.1%;
  top: 20.3%;
}
.logo-part-6 {
  left: 67.6%;
  top: 20.3%;
}
.logo-part-7 {
  left: 55.7%;
  top: 7.3%;
}
.logo-part-8 {
  left: 0;
  top: 2.2%;
}
</style>
