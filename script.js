// Love Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Apply configuration
    function applyConfig() {
        if (window.CONFIG) {
            // Update subtitle
            const subtitle = document.getElementById('subtitle');
            if (subtitle) {
                subtitle.textContent = CONFIG.messages.subtitle;
            }
            
            // Update partner name and description
            const partnerName = document.getElementById('partnerName');
            if (partnerName) {
                partnerName.textContent = `${CONFIG.partnerName} 💕`;
            }
            
            const partnerDescription = document.getElementById('partnerDescription');
            if (partnerDescription) {
                partnerDescription.textContent = CONFIG.characters.partner;
            }
            
            // Update your name and description
            const yourName = document.getElementById('yourName');
            if (yourName) {
                yourName.textContent = `${CONFIG.yourName} 💙`;
            }
            
            const yourDescription = document.getElementById('yourDescription');
            if (yourDescription) {
                yourDescription.textContent = CONFIG.characters.you;
            }
            
            // Update love note
            const loveNoteText = document.getElementById('loveNoteText');
            if (loveNoteText) {
                loveNoteText.textContent = CONFIG.messages.loveNote;
            }
            
            // Update memory descriptions
            const memoryLateNight = document.getElementById('memoryLateNight');
            if (memoryLateNight) {
                memoryLateNight.textContent = CONFIG.memories.lateNight;
            }
            
            const memoryFirstMeeting = document.getElementById('memoryFirstMeeting');
            if (memoryFirstMeeting) {
                memoryFirstMeeting.textContent = CONFIG.memories.firstMeeting;
            }
            
            const memoryCare = document.getElementById('memoryCare');
            if (memoryCare) {
                memoryCare.textContent = CONFIG.memories.care;
            }
            
            // Update special message
            const specialMessageTitle = document.getElementById('specialMessageTitle');
            if (specialMessageTitle) {
                specialMessageTitle.textContent = 'for you my god asil';
            }
            
            const specialMessage1 = document.getElementById('specialMessage1');
            if (specialMessage1) {
                specialMessage1.textContent = CONFIG.messages.specialMessage;
            }
            
            const specialMessage2 = document.getElementById('specialMessage2');
            if (specialMessage2) {
                specialMessage2.textContent = CONFIG.messages.specialMessage2;
            }
            
            const signature = document.getElementById('signature');
            if (signature) {
                signature.textContent = CONFIG.messages.signature;
            }
        }
    }
    
    // Apply config on load
    applyConfig();

    // Display the elapsed time since the relationship start date in local time.
    const relationshipStart = new Date(2025, 0, 24, 1, 54, 0);
    const counterDays = document.getElementById('counterDays');
    const counterHours = document.getElementById('counterHours');
    const counterMinutes = document.getElementById('counterMinutes');
    const counterSeconds = document.getElementById('counterSeconds');

    function updateRelationshipCounter() {
        const elapsedSeconds = Math.max(0, Math.floor((Date.now() - relationshipStart.getTime()) / 1000));
        const days = Math.floor(elapsedSeconds / 86400);
        const hours = Math.floor((elapsedSeconds % 86400) / 3600);
        const minutes = Math.floor((elapsedSeconds % 3600) / 60);
        const seconds = elapsedSeconds % 60;

        counterDays.textContent = days.toLocaleString('ar');
        counterHours.textContent = String(hours).padStart(2, '0');
        counterMinutes.textContent = String(minutes).padStart(2, '0');
        counterSeconds.textContent = String(seconds).padStart(2, '0');
    }

    updateRelationshipCounter();
    setInterval(updateRelationshipCounter, 1000);
    
    // Music Control
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    let isPlaying = false;

    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.textContent = '🎵';
            isPlaying = false;
        } else {
            bgMusic.play().then(() => {
                musicToggle.textContent = '🔊';
                isPlaying = true;
            }).catch(() => {
                musicToggle.textContent = '❌';
                console.log('Music could not be played');
            });
        }
    });

    // Custom Heart Music Player
    const kkAudio = document.getElementById('kkAudio');
    const heartPlayButton = document.getElementById('heartPlayButton');
    const vinylRecord = document.querySelector('.vinyl-record');

    if (kkAudio && heartPlayButton && vinylRecord) {
        heartPlayButton.addEventListener('click', async function() {
            if (kkAudio.paused) {
                try {
                    await kkAudio.play();
                } catch (error) {
                    console.log('Music could not be played');
                }
            } else {
                kkAudio.pause();
            }
        });

        kkAudio.addEventListener('play', function() {
            heartPlayButton.classList.add('is-playing');
            vinylRecord.classList.add('is-playing');
            heartPlayButton.setAttribute('aria-label', 'إيقاف الأغنية');
        });

        kkAudio.addEventListener('pause', function() {
            heartPlayButton.classList.remove('is-playing');
            vinylRecord.classList.remove('is-playing');
            heartPlayButton.setAttribute('aria-label', 'تشغيل الأغنية');
        });

        kkAudio.addEventListener('ended', function() {
            heartPlayButton.classList.remove('is-playing');
            vinylRecord.classList.remove('is-playing');
            heartPlayButton.setAttribute('aria-label', 'تشغيل الأغنية');
        });
    }

    // Make only the dark background connected to the image edges transparent.
    const songNoteImage = document.querySelector('.song-note');
    if (songNoteImage) {
        const removeSongNoteBackground = function() {
            const width = songNoteImage.naturalWidth;
            const height = songNoteImage.naturalHeight;
            if (!width || !height) {
                console.error('Could not process the song note image.');
                return;
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const context = canvas.getContext('2d', { willReadFrequently: true });
            if (!context) {
                throw new Error('Could not create a canvas context for the song note image.');
            }

            context.drawImage(songNoteImage, 0, 0);
            const imageData = context.getImageData(0, 0, width, height);
            const { data } = imageData;
            const pixelCount = width * height;
            const background = new Uint8Array(pixelCount);
            const queue = new Uint32Array(pixelCount);
            let queueStart = 0;
            let queueEnd = 0;

            const isDarkBackground = function(index) {
                const offset = index * 4;
                const red = data[offset];
                const green = data[offset + 1];
                const blue = data[offset + 2];
                const brightest = Math.max(red, green, blue);
                const darkest = Math.min(red, green, blue);
                return brightest <= 100 && brightest - darkest <= 50;
            };

            const addBackgroundPixel = function(index) {
                if (!background[index] && isDarkBackground(index)) {
                    background[index] = 1;
                    queue[queueEnd] = index;
                    queueEnd += 1;
                }
            };

            for (let x = 0; x < width; x += 1) {
                addBackgroundPixel(x);
                addBackgroundPixel((height - 1) * width + x);
            }
            for (let y = 0; y < height; y += 1) {
                addBackgroundPixel(y * width);
                addBackgroundPixel(y * width + width - 1);
            }

            while (queueStart < queueEnd) {
                const index = queue[queueStart];
                queueStart += 1;
                const x = index % width;

                if (x > 0) addBackgroundPixel(index - 1);
                if (x < width - 1) addBackgroundPixel(index + 1);
                if (index >= width) addBackgroundPixel(index - width);
                if (index < pixelCount - width) addBackgroundPixel(index + width);
            }

            for (let index = 0; index < pixelCount; index += 1) {
                if (background[index]) {
                    const offset = index * 4;
                    const brightness = 0.299 * data[offset] + 0.587 * data[offset + 1] + 0.114 * data[offset + 2];
                    data[offset + 3] = Math.max(0, Math.min(255, Math.round((brightness - 20) * 255 / 80)));
                }
            }

            context.putImageData(imageData, 0, 0);
            songNoteImage.src = canvas.toDataURL('image/png');
        };

        if (songNoteImage.complete) {
            removeSongNoteBackground();
        } else {
            songNoteImage.addEventListener('load', removeSongNoteBackground, { once: true });
            songNoteImage.addEventListener('error', function() {
                console.error('Could not load the song note image.');
            }, { once: true });
        }
    }

    // Reveal the closing letter
    const letterRevealButton = document.getElementById('letterRevealButton');
    const letterDialog = document.getElementById('letterDialog');
    const letterDialogClose = document.querySelector('.letter-dialog-close');

    if (letterRevealButton && letterDialog && letterDialogClose) {
        letterRevealButton.addEventListener('click', function() {
            letterDialog.showModal();
        });

        letterDialogClose.addEventListener('click', function() {
            letterDialog.close();
        });

        letterDialog.addEventListener('click', function(event) {
            if (event.target === letterDialog) {
                letterDialog.close();
            }
        });
    }

    // Love Note Toggle
    const loveButton = document.getElementById('loveButton');
    const loveNote = document.getElementById('loveNote');

    loveButton.addEventListener('click', function() {
        loveNote.classList.toggle('visible');
        if (loveNote.classList.contains('visible')) {
            loveButton.textContent = 'اهيم بيج 💝';
            createHeartBurst();
        } else {
            loveButton.textContent = 'حصلي هديتج عيناي';
        }
    });

    // Create heart burst effect
    function createHeartBurst() {
        const heartsContainer = document.querySelector('.hearts-container');
        const burstHearts = ['💕', '💖', '💗', '💘', '💝', '💞'];
        
        for (let i = 0; i < 10; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = burstHearts[Math.floor(Math.random() * burstHearts.length)];
            heart.style.left = (Math.random() * 80 + 10) + '%';
            heart.style.top = (Math.random() * 80 + 10) + '%';
            heart.style.animation = 'float 2s ease-out forwards';
            heart.style.fontSize = '25px';
            heart.style.zIndex = '1000';
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }
    }

    // Kiss Counter
    let kissCount = 0;
    const kissButton = document.getElementById('kissButton');
    const kissCountDisplay = document.getElementById('kissCount');
    const kissPhrases = window.CONFIG.kissPhrases;

    kissButton.addEventListener('click', function() {
        kissCount++;
        kissCountDisplay.textContent = kissPhrases[(kissCount - 1) % kissPhrases.length];
        createKissEffect();
        
        // Add special messages for certain kiss counts
        if (window.CONFIG && window.CONFIG.kissMessages) {
            if (kissCount === 10 && window.CONFIG.kissMessages[10]) {
                showSpecialMessage(window.CONFIG.kissMessages[10]);
            } else if (kissCount === 50 && window.CONFIG.kissMessages[50]) {
                showSpecialMessage(window.CONFIG.kissMessages[50]);
            } else if (kissCount === 100 && window.CONFIG.kissMessages[100]) {
                showSpecialMessage(window.CONFIG.kissMessages[100]);
            }
        }
    });

    // Create kiss effect
    function createKissEffect() {
        const kissEffects = document.querySelector('.kiss-effects');
        const kissSymbols = ['💋', '💕', '💖', '💗', '😘'];
        
        for (let i = 0; i < 5; i++) {
            const kiss = document.createElement('div');
            kiss.textContent = kissSymbols[Math.floor(Math.random() * kissSymbols.length)];
            kiss.style.position = 'absolute';
            kiss.style.left = Math.random() * 100 + '%';
            kiss.style.top = Math.random() * 100 + '%';
            kiss.style.fontSize = '30px';
            kiss.style.animation = 'float 2s ease-out forwards';
            kiss.style.pointerEvents = 'none';
            kiss.style.zIndex = '1000';
            kissEffects.appendChild(kiss);
            
            setTimeout(() => {
                kiss.remove();
            }, 2000);
        }
    }

    // Show special message
    function showSpecialMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.textContent = message;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '50%';
        messageDiv.style.left = '50%';
        messageDiv.style.transform = 'translate(-50%, -50%)';
        messageDiv.style.background = 'linear-gradient(135deg, #FF69B4, #FF1493)';
        messageDiv.style.color = 'white';
        messageDiv.style.padding = '1rem 2rem';
        messageDiv.style.borderRadius = '2rem';
        messageDiv.style.fontFamily = 'Cormorant Garamond, serif';
        messageDiv.style.fontSize = '1.5rem';
        messageDiv.style.fontWeight = '600';
        messageDiv.style.boxShadow = '0 10px 30px rgba(255, 105, 180, 0.4)';
        messageDiv.style.zIndex = '10000';
        messageDiv.style.animation = 'glow 2s ease-in-out infinite alternate';
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }

    // Memory Gallery Interactions
    const memoryCards = document.querySelectorAll('.memory-card');
    
    memoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const memoryType = this.dataset.memory;
            createMemoryEffect(memoryType);
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // Create memory effects
    function createMemoryEffect(type) {
        if (window.CONFIG && window.CONFIG.memoryMessages) {
            switch(type) {
                case 'late-night':
                    createStars();
                    showMemoryMessage(window.CONFIG.memoryMessages.lateNight || "Those late nights talking with you are my favorite memories 🌙✨");
                    break;
                case 'first-meeting':
                    createSparkles();
                    showMemoryMessage(window.CONFIG.memoryMessages.firstMeeting || "Quety, u r my peace and every moment with u feels like i wanna spend my whole life w u 💫💕");
                    break;
                case 'care':
                    createHeartRain();
                    showMemoryMessage(window.CONFIG.memoryMessages.care || "Quety, u can never be replaced and u hold a position so strong in my life 💕");
                    break;
            }
        }
    }

    // Create starry night effect
    function createStars() {
        const heartsContainer = document.querySelector('.hearts-container');
        
        for (let i = 0; i < 20; i++) {
            const star = document.createElement('div');
            star.textContent = '✨';
            star.style.position = 'absolute';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.fontSize = '20px';
            star.style.animation = 'float 3s ease-in-out infinite';
            star.style.animationDelay = Math.random() * 3 + 's';
            star.style.pointerEvents = 'none';
            heartsContainer.appendChild(star);
            
            setTimeout(() => {
                star.remove();
            }, 5000);
        }
    }

    // Create sparkle effect
    function createSparkles() {
        const heartsContainer = document.querySelector('.hearts-container');
        const sparkles = ['✨', '⭐', '💫', '🌟'];
        
        for (let i = 0; i < 15; i++) {
            const sparkle = document.createElement('div');
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'absolute';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.fontSize = '25px';
            sparkle.style.animation = 'float 2s ease-out forwards';
            sparkle.style.pointerEvents = 'none';
            heartsContainer.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }
    }

    // Create heart rain effect
    function createHeartRain() {
        const heartsContainer = document.querySelector('.hearts-container');
        const hearts = ['💕', '💖', '💗', '💘', '💝', '💞'];
        
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.position = 'absolute';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.top = '-50px';
                heart.style.fontSize = '20px';
                heart.style.animation = 'rainDown 3s linear forwards';
                heart.style.pointerEvents = 'none';
                heartsContainer.appendChild(heart);
                
                setTimeout(() => {
                    heart.remove();
                }, 3000);
            }, i * 100);
        }
    }

    // Add rain animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainDown {
            to {
                transform: translateY(calc(100vh + 50px));
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Show memory message
    function showMemoryMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.textContent = message;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '20%';
        messageDiv.style.left = '50%';
        messageDiv.style.transform = 'translate(-50%, -50%)';
        messageDiv.style.background = 'rgba(255, 255, 255, 0.95)';
        messageDiv.style.color = '#FF1493';
        messageDiv.style.padding = '1.5rem 2rem';
        messageDiv.style.borderRadius = '1rem';
        messageDiv.style.fontFamily = 'Cormorant Garamond, serif';
        messageDiv.style.fontSize = '1.3rem';
        messageDiv.style.fontWeight = '600';
        messageDiv.style.boxShadow = '0 10px 30px rgba(255, 105, 180, 0.3)';
        messageDiv.style.zIndex = '10000';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.maxWidth = '90%';
        messageDiv.style.backdropFilter = 'blur(10px)';
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.opacity = '0';
            messageDiv.style.transform = 'translate(-50%, -50%) scale(0.8)';
            setTimeout(() => {
                messageDiv.remove();
            }, 500);
        }, 3000);
    }

    // Character interactions
    const partnerCharacter = document.getElementById('partner');
    const youCharacter = document.getElementById('you');

    if (partnerCharacter) {
        partnerCharacter.addEventListener('click', function() {
            const message = window.CONFIG && window.CONFIG.characterMessages && window.CONFIG.characterMessages.partner 
                ? `${window.CONFIG.partnerName}, ${window.CONFIG.characterMessages.partner}`
                : "You're the most beautiful person in the world! 💕";
            showSpecialMessage(message);
            createHeartBurst();
        });
    }

    if (youCharacter) {
        youCharacter.addEventListener('click', function() {
            const message = window.CONFIG && window.CONFIG.characterMessages && window.CONFIG.characterMessages.you 
                ? window.CONFIG.characterMessages.you
                : "I'm so lucky to have you in my life! 💖";
            showSpecialMessage(message);
            createSparkles();
        });
    }

    // Initialize
    // Add some initial animations
    setTimeout(() => {
        document.querySelector('.main-title').style.animation = 'glow 2s ease-in-out infinite alternate';
    }, 1000);

    // Add smooth scrolling to sections
    document.querySelectorAll('section').forEach(section => {
        section.style.scrollMarginTop = '2rem';
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
});