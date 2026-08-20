const navLinks = document.querySelectorAll('header nav a');
const logoLinks = document.querySelector('.logo');
const sections = document.querySelectorAll('section');
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('header nav');

menuIcon.addEventListener('click', () =>  {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

const activePage  = () => {
    const header = document.querySelector('header');
    const barsBox = document.querySelector('.bars-box');

    header.classList.remove('active');
    setTimeout(() => {
        header.classList.add('active');
    }, 1100);

    navLinks.forEach(link => {
        link.classList. remove('active');
    });

    barsBox.classList.remove('active');
    setTimeout(() => {
        barsBox.classList.add('active');
    }, 1100);

    sections.forEach(section => {
        section.classList. remove('active');
    });

    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
}

navLinks.forEach((link, idx) => {
    link.addEventListener('click', () => {
        if (!link.classList.contains('active')) {
            activePage();
        
            link.classList.add('active');

            setTimeout(() => {
                sections[idx].classList.add('active');
            }, 1100);
        }
    });
});    

logoLinks.addEventListener('click', () => {
    if (!navLinks[0].classList.contains('active')) {
        activePage();

        navLinks[0].classList.add('active');

        setTimeout(() => {
            sections[0].classList.add('active');
        }, 1100);
    }
});
// const resumeBtns = document.querySelectorAll('.resume-btn');

// resumeBtns.forEach((Btn, idx) => {
//     btn.addEventListener('click', () => {
//         const resumeDetails = document.querySelectorAll('.resume-detail');

//         resumeBtns.forEach(btn => {
//             btn.classList.remove('active');
//             // script.js mein line 71 ko change karein
//             imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;
//         });
//         btn.classList.add('active');

//         resumeDetails.forEach(detail => {
//             detail.classList.remove('active');
//         });
//         resumeDetails[idx].classList.add('active');

// script.js ke resume buttons wale section ko ye code se replace karein (line 45-56)
const resumeBtns = document.querySelectorAll('.resume-btn');

resumeBtns.forEach((btn, idx) => {  // yahan 'btn' parameter ko sahi se define karein
    btn.addEventListener('click', () => {
        const resumeDetails = document.querySelectorAll('.resume-detail');

        // Sabhi buttons se active class hatao
        resumeBtns.forEach(button => {
            button.classList.remove('active');
        });
        
        // Current button pe active class lagao
        btn.classList.add('active');

        // Sabhi details ko hide karo
        resumeDetails.forEach(detail => {
            detail.classList.remove('active');
        });
        
        // Current detail ko show karo
        if(resumeDetails[idx]) {
            resumeDetails[idx].classList.add('active');
        }
    });
});
//     });
// });

// const arrowRight = document.querySelector('.portfolio-box .navigation .arrow-right');
// const arrowLeft = document.querySelector('.portfolio-box .navigation .arrow-left');

// let index = 0;

// const activePortfolio = () => {
//     const imgSlide = document.querySelector('.portfolio-carousel .img-slide');
//     const portfolioDetails = document.querySelectorAll('.portfolio-detail');

//     imgSlide.computedStyleMap.transfor =`translateX(calc(${index * -100}% - ${index * 2}rem))`;

//     portfolioDetails.forEach(detail => {
//         detail.classList.remove('active');
//     });
//     portfolioDetails[index].classList.add('active');
// }

// arrowRight.addEventListener('click', () => {
//     if (index < 4) {
//         index++;
//         arrowLeft.classList.remove('disabled');
//     }
//     else {
//         index = 5;
//         arrowRight.classList.add('disabled');
//     }

//     activePortfolio();
// });

// arrowLeft.addEventListener('click', () => {
//     if (index > 1) {
//         index--;
//         arrowRight.classList.remove('disabled');
//     }
//     else {
//         index = 0;
//         arrowLeft.classList.add('disabled');
//     }

//     activePortfolio();
// });

// script.js mein ye code add/update karein
document.addEventListener('DOMContentLoaded', function() {
    // Portfolio Carousel Fix
    const portfolioCarousel = () => {
        const imgSlide = document.querySelector('.img-slide');
        const portfolioDetails = document.querySelectorAll('.portfolio-detail');
        const arrowRight = document.querySelector('.arrow-right');
        const arrowLeft = document.querySelector('.arrow-left');
        
        let index = 0;
        
        if(imgSlide && portfolioDetails.length > 0) {
            const updateCarousel = () => {
                imgSlide.style.transform = `translateX(-${index * 100}%)`;
                
                portfolioDetails.forEach(detail => {
                    detail.classList.remove('active');
                });
                portfolioDetails[index].classList.add('active');
                
                // Navigation buttons state
                arrowLeft.classList.toggle('disabled', index === 0);
                arrowRight.classList.toggle('disabled', index === portfolioDetails.length - 1);
            };
            
            arrowRight?.addEventListener('click', () => {
                if(index < portfolioDetails.length - 1) {
                    index++;
                    updateCarousel();
                }
            });
            
            arrowLeft?.addEventListener('click', () => {
                if(index > 0) {
                    index--;
                    updateCarousel();
                }
            });
            
            // Initialize
            updateCarousel();
        }
    };
    
    portfolioCarousel();
});

// ============================================================
// CONTACT FORM -> WHATSAPP
// ============================================================
// IMPORTANT: Replace only the number below with your WhatsApp number.
// Include country code. Do NOT use +, spaces, brackets, or hyphens.
// Example India: 919876543210
const WHATSAPP_NUMBER = "919026619235";

const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#contactName").value.trim();
        const email = document.querySelector("#contactEmail").value.trim();
        const mobile = document.querySelector("#contactMobile").value.trim();
        const city = document.querySelector("#contactCity").value.trim();
        const message = document.querySelector("#contactMessage").value.trim();

        const whatsappMessage =
`*New Website Enquiry*%0A%0A` +
`*Name:* ${encodeURIComponent(name)}%0A` +
`*Email:* ${encodeURIComponent(email)}%0A` +
`*Mobile:* ${encodeURIComponent(mobile)}%0A` +
`*City:* ${encodeURIComponent(city)}%0A%0A` +
`*Message:* ${encodeURIComponent(message)}`;

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
}
