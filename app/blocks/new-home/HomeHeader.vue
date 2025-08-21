<template>
  <header class="home-header">
    <div class="header-container">
      <!-- Logo -->
      <div class="logo-container">
        <HeadBarLogo
          :width="162"
          :height="32"
        />
      </div>

      <!-- Navigation -->
      <nav class="navigation">
        <div class="nav-item">
          <span class="nav-text active">Genesis Nodes</span>
        </div>

        <div class="nav-dot" />

        <div class="nav-item">
          <span class="nav-text">Solution</span>
        </div>

        <div class="nav-dot" />

        <div class="nav-item">
          <span class="nav-text">Network</span>
        </div>

        <div class="nav-dot" />

        <div class="nav-item">
          <span class="nav-text">Developer</span>
        </div>

        <div class="nav-dot" />

        <div class="nav-item">
          <span class="nav-text">Community</span>
          <div class="arrow-icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="#C1C1FF"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </nav>

      <!-- Connect Wallet Button -->
      <button class="connect-wallet-btn">
        <span class="btn-text">Connect wallet</span>
        <icon-wallet class="btn-icon" />
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.home-header {
  width: 100%;
  height: 72px;
  border-bottom: 0.5px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -46px;
    right: -189px;
    width: 182px;
    height: 139px;
    background: linear-gradient(-90deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0) 63%);
    border-radius: 50%;
    filter: blur(2px);
    pointer-events: none;
  }
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 10px 40px;
  gap: 24px;
}

.logo-container {
  flex-shrink: 0;
}

.navigation {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  gap: 24px;
  padding: 0 40px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover .nav-text {
    color: #ffffff;
  }
}

.nav-text {
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  color: #C1C1FF;
  transition: color 0.3s ease;

  &.active {
    font-weight: 500;
    color: #ffffff;
  }
}

.nav-dot {
  width: 3px;
  height: 3px;
  background-color: #C1C1FF;
  border-radius: 50%;
  flex-shrink: 0;
}

.arrow-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  padding-bottom: 1px;
}

.connect-wallet-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 14px 24px;
  height: 40px;
  border: 1px solid #FFFFFF;
  border-radius: 40px;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(126, 84, 241, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
}

.btn-text {
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  color: #ffffff;
  white-space: nowrap;
}

.btn-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
}

// Responsive design
@media (max-width: 1200px) {
  .header-container {
    padding: 10px 20px;
  }

  .navigation {
    padding: 0 20px;
    gap: 16px;
  }
}

@media (max-width: 768px) {
  .home-header {
    height: 64px;
  }

  .header-container {
    padding: 8px 16px;
    gap: 16px;
  }

  .navigation {
    padding: 0 16px;
    gap: 12px;
  }

  .nav-text {
    font-size: 14px;
  }

  .connect-wallet-btn {
    padding: 12px 20px;
    height: 36px;
  }

  .btn-text {
    font-size: 14px;
  }

  .btn-icon {
    width: 28px;
    height: 28px;
  }
}

@media (max-width: 640px) {
  .navigation {
    display: none;
  }

  .header-container {
    justify-content: space-between;
  }
}
</style>
