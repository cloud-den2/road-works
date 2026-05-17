const crosswalk = {
  lightBlock: document.querySelector('.traffic-light'),
  greenLight: document.querySelector('#green'),
  zebra: document.querySelector('.zebra'),

  openBtn: document.querySelector('.open-btn'),
  container: document.querySelector('.container'),
  modal: document.querySelector('.modal'),
  modalBtn: document.querySelector('.modal__btn'),
  closeIcon: document.querySelector('.modal__header img'),
  radioButtons: document.querySelectorAll('input[name="direction"]'),

  changeTheLight: function(event) {
    event.target.classList.add('active');

    if (event.target.previousElementSibling) {
      event.target.previousElementSibling.classList.remove('active');
    } else {
      event.target.nextElementSibling.classList.remove('active');
    }
  },

  openModal: function() {
    this.container.classList.add('active');
    this.modal.classList.add('active');
  },

  closeModal: function() {
    this.container.classList.remove('active');
    this.modal.classList.remove('active');
  },

  checkTheLight: function() {
    if (this.greenLight.classList.contains('active')) {
      this.openModal();
    } else {
      let timer = setInterval(() => {
        this.zebra.classList.toggle('red');
      }, 300);

      setTimeout(() => {
        clearInterval(timer);
        this.zebra.classList.remove('red');
      }, 2000);
    }
  },

  sendDirection: function(event) {
    event.preventDefault();

    const selectedDirection = document.querySelector('input[name="direction"]:checked');
    const whiteStripes = document.querySelectorAll('.white');

    whiteStripes.forEach(function(stripe) {
      stripe.innerHTML = '';

      const img = document.createElement('img');
      img.src = 'arrow-top-svgrepo-com.svg';
      img.style.width = '30px';
      img.style.height = '30px';

      if (selectedDirection.value === 'down') {
        img.style.transform = 'rotate(180deg)';
      }

      stripe.appendChild(img);
    });

    this.closeModal();
  },

  init: function() {
    this.lightBlock.addEventListener('click', (event) => {
      this.changeTheLight(event);
    });

    this.openBtn.addEventListener('click', () => {
      this.checkTheLight();
    });

    this.closeIcon.addEventListener('click', () => {
      this.closeModal();
    });

    this.container.addEventListener('click', (event) => {
      if (!event.target.closest('.modal')) {
        this.closeModal();
      }
    });

    this.radioButtons.forEach((radio) => {
      radio.addEventListener('change', () => {
        this.modalBtn.removeAttribute('disabled');
      });
    });

    this.modalBtn.addEventListener('click', (event) => {
      this.sendDirection(event);
    });
  }
};

crosswalk.init();