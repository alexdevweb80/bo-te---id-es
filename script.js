document.addEventListener('DOMContentLoaded', () => {
    // 1. Smoke Effect System
    const smokeContainer = document.getElementById('smoke-container');
    const particleCount = 12;

    function createSmokeParticle() {
        const particle = document.createElement('div');
        particle.className = 'smoke-particle';
        
        // Randomize starting position and animation
        const left = Math.random() * 100;
        const size = 300 + Math.random() * 300;
        const duration = 15 + Math.random() * 15;
        const delay = Math.random() * 20;

        particle.style.left = `${left}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `-${delay}s`;

        smokeContainer.appendChild(particle);

        // Remove and recreate for continuous loop
        particle.addEventListener('animationiteration', () => {
            particle.style.left = `${Math.random() * 100}%`;
        });
    }

    for (let i = 0; i < particleCount; i++) {
        createSmokeParticle();
    }

    // 1b. Fire Particle System (Embers/Sparks)
    const fireOverlay = document.getElementById('fire-overlay');
    const fireParticleCount = 40;

    function createFireParticle() {
        const particle = document.createElement('div');
        particle.className = 'fire-particle';
        
        const size = 2 + Math.random() * 6;
        const left = Math.random() * 100;
        const duration = 3 + Math.random() * 7;
        const delay = Math.random() * 5;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.setProperty('--duration', `${duration}s`);
        particle.style.animationDelay = `-${delay}s`;
        
        fireOverlay.appendChild(particle);
    }

    for (let i = 0; i < fireParticleCount; i++) {
        createFireParticle();
    }

    // Add a fire base glow if not present
    const fireGlowDiv = document.createElement('div');
    fireGlowDiv.className = 'fire-bottom-glow';
    document.body.appendChild(fireGlowDiv);

    // 2. Discord Webhook Integration
    const form = document.getElementById('suggestion-form');
    const statusMsg = document.getElementById('status-message');
    const submitBtn = document.getElementById('submit-btn');
    const webhookUrl = 'https://discordapp.com/api/webhooks/1488203153273782343/Kl0GCRbVwUdMlqR_nS54BNXf7YQq5krni3V8hUkmfIHA_4yWmWxviC2uPrFTPbnJEIvT';

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Disable button during submission
        submitBtn.disabled = true;
        submitBtn.querySelector('.btn-text').textContent = 'Transmission en cours...';

        const formData = new FormData(form);
        const firstName = formData.get('firstName');
        const lastName = formData.get('lastName');
        const idea = formData.get('idea');

        const payload = {
            embeds: [{
                title: '🔥 Nouvelle Idée B.S.P.V',
                color: 0xE63946, // Fire Red
                fields: [
                    {
                        name: '🚒 De la part de',
                        value: `${firstName} ${lastName}`,
                        inline: true
                    },
                    {
                        name: '💡 Suggestion',
                        value: idea
                    }
                ],
                timestamp: new Date().toISOString(),
                footer: {
                    text: 'Système de Suggestion B.S.P.V'
                }
            }]
        };

        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                showStatus('Merci ! Votre idée a été transmise avec succès aux pompiers.', 'success');
                form.reset();
            } else {
                throw new Error('Erreur lors de l\'envoi');
            }
        } catch (error) {
            console.error('Webhook Error:', error);
            showStatus('Oups ! Une erreur est survenue lors de l\'envoi. Veuillez réessayer plus tard.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.querySelector('.btn-text').textContent = 'Envoyer l\'idée';
        }
    });

    function showStatus(text, type) {
        statusMsg.textContent = text;
        statusMsg.className = `status-message ${type}`;
        statusMsg.classList.remove('hidden');

        // Scroll to status message on mobile
        statusMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Hide after 6 seconds
        setTimeout(() => {
            statusMsg.classList.add('hidden');
        }, 6000);
    }
});
