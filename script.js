const wellLabLinks = [
    { label: "Currais Novos", url: "https://wa.me/5584992150303" },
    { label: "Cerro Corá | Lidyane", url: "https://wa.me/5584999506635" },
    { label: "Lagoa Nova | Miria", url: "https://wa.me/5584981501601" },
    { label: "São Vicente | Dinha", url: "https://wa.me/5584981858112" }
];

const wellFarmaLinks = [
    { label: "Currais Novos | Promorar", url: "https://wa.me/+5584999446728" },
    { label: "Currais Novos | Parque Dourado", url: "https://wa.me/+5584999468189" },
    { label: "Japi", url: "https://wa.me/+5584986234573" },
    { label: "Lajes Pintadas", url: "https://wa.me/+5584987302979" },
    { label: "Tangará", url: "https://wa.me/+5584996580058" },
    { label: "Santa Cruz", url: "https://wa.me/+5584999975656" },
    { label: "São Bento do Trairí", url: "https://wa.me/+5584986342960" }
];

document.addEventListener('DOMContentLoaded', () => {
    const renderLinks = (links, containerId) => {
        const container = document.getElementById(containerId);
        
        if (!container) return;

        links.forEach(link => {
            const a = document.createElement('a');
            a.href = link.url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'whatsapp-btn';
            
            // SVG for WhatsApp Icon
            a.innerHTML = `
                <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.06 3.978l-1.127 4.117 4.2-.1.102.059a7.8 7.8 0 0 0 3.793.981h.003c4.368 0 7.926-3.558 7.93-7.93a7.9 7.9 0 0 0-2.359-5.607zm-5.607 12.758a6.5 6.5 0 0 1-3.308-.905l-.237-.14-2.458.065.665-2.43-.153-.244a6.44 6.44 0 0 1-1.01-3.393c0-3.585 2.916-6.501 6.505-6.501 1.739 0 3.373.676 4.601 1.905a6.47 6.47 0 0 1 1.902 4.61c-.003 3.585-2.919 6.501-6.507 6.501m3.61-4.817c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
                </svg>
                <span>${link.label}</span>
            `;
            container.appendChild(a);
        });
    };

    renderLinks(wellLabLinks, 'well-lab-links');
    renderLinks(wellFarmaLinks, 'well-farma-links');
});
