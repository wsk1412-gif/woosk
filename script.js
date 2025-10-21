// 고양이 카드 인터랙티브 기능
document.addEventListener('DOMContentLoaded', function() {
    const card = document.querySelector('.card');
    const cat = document.querySelector('.cat');
    const pupils = document.querySelectorAll('.pupil');
    const tail = document.querySelector('.cat-tail');
    const eyes = document.querySelectorAll('.cat-eye');
    const actionButtons = document.querySelectorAll('.action-btn');
    
    // 카드 클릭 이벤트
    card.addEventListener('click', function() {
        // 고양이가 깜짝 놀라는 애니메이션
        cat.style.animation = 'none';
        cat.offsetHeight; // 강제 리플로우
        cat.style.animation = 'surprise 0.5s ease-out';
        
        // 눈이 커지는 효과
        eyes.forEach(eye => {
            eye.style.transform = 'scale(1.2)';
            eye.style.background = '#ff4757';
        });
        
        // 꼬리가 세워지는 효과
        tail.style.transform = 'rotate(45deg)';
        tail.style.animation = 'none';
        
        // 0.5초 후 원래 상태로 복귀
        setTimeout(() => {
            cat.style.animation = '';
            eyes.forEach(eye => {
                eye.style.transform = '';
                eye.style.background = '';
            });
            tail.style.transform = '';
            tail.style.animation = 'tail-wag 1.5s ease-in-out infinite';
        }, 500);
        
        // 귀여운 소리 효과 (시각적)
        showMeowEffect();
    });
    
    // 마우스 호버 시 고양이가 마우스를 따라 보는 효과
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const deltaX = (x - centerX) / centerX;
        const deltaY = (y - centerY) / centerY;
        
        // 동공이 마우스를 따라 움직임
        pupils.forEach(pupil => {
            const maxMove = 3;
            const moveX = deltaX * maxMove;
            const moveY = deltaY * maxMove;
            pupil.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
        });
    });
    
    // 마우스가 카드를 벗어날 때 동공이 중앙으로 돌아옴
    card.addEventListener('mouseleave', function() {
        pupils.forEach(pupil => {
            pupil.style.transform = 'translate(-50%, -50%)';
        });
    });
    
    // 고양이 꼬리 클릭 이벤트 (꼬리만 따로 클릭 가능)
    tail.addEventListener('click', function(e) {
        e.stopPropagation(); // 카드 클릭 이벤트 방지
        
        // 꼬리가 빠르게 흔들리는 애니메이션
        tail.style.animation = 'tail-wag-fast 0.3s ease-in-out 3';
        
        // 고양이가 짜증내는 효과
        cat.style.animation = 'annoyed 0.3s ease-out';
        
        setTimeout(() => {
            tail.style.animation = 'tail-wag 1.5s ease-in-out infinite';
            cat.style.animation = '';
        }, 900);
    });
    
    // 고양이 눈 클릭 시 윙크 효과
    eyes.forEach(eye => {
        eye.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // 윙크 애니메이션
            this.style.animation = 'wink 0.3s ease-out';
            
            setTimeout(() => {
                this.style.animation = 'blink 3s infinite';
            }, 300);
        });
    });
    
    // 랜덤하게 고양이가 하품하는 효과
    setInterval(() => {
        if (Math.random() < 0.1) { // 10% 확률
            cat.style.animation = 'yawn 1s ease-out';
            setTimeout(() => {
                cat.style.animation = '';
            }, 1000);
        }
    }, 5000);
    
    // 액션 버튼 이벤트들
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            
            // 기존 애니메이션 클래스 제거
            cat.classList.remove('dancing', 'sleeping', 'playing');
            
            // 버튼별 애니메이션 적용
            switch(action) {
                case 'dance':
                    cat.classList.add('dancing');
                    showActionMessage('💃 춤춰요!');
                    break;
                case 'sleep':
                    cat.classList.add('sleeping');
                    showActionMessage('😴 잠들어요...');
                    break;
                case 'play':
                    cat.classList.add('playing');
                    showActionMessage('🎾 놀아요!');
                    break;
            }
            
            // 5초 후 애니메이션 중지
            setTimeout(() => {
                cat.classList.remove('dancing', 'sleeping', 'playing');
            }, 5000);
        });
    });
});

// 야옹 효과 표시 함수
function showMeowEffect() {
    const meow = document.createElement('div');
    meow.textContent = '야옹! 🐱';
    meow.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 24px;
        font-weight: bold;
        color: #ff6b9d;
        pointer-events: none;
        z-index: 1000;
        animation: meow-pop 1s ease-out forwards;
    `;
    
    document.querySelector('.card').appendChild(meow);
    
    setTimeout(() => {
        meow.remove();
    }, 1000);
}

// 액션 메시지 표시 함수
function showActionMessage(message) {
    const actionMsg = document.createElement('div');
    actionMsg.textContent = message;
    actionMsg.style.cssText = `
        position: absolute;
        top: 30%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 20px;
        font-weight: bold;
        color: #333;
        pointer-events: none;
        z-index: 1000;
        animation: action-pop 2s ease-out forwards;
        text-shadow: 2px 2px 4px rgba(255, 255, 255, 0.8);
    `;
    
    document.querySelector('.card').appendChild(actionMsg);
    
    setTimeout(() => {
        actionMsg.remove();
    }, 2000);
}

// CSS 애니메이션을 동적으로 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes surprise {
        0% { transform: translate(-50%, -50%) scale(1); }
        50% { transform: translate(-50%, -50%) scale(1.1) rotate(5deg); }
        100% { transform: translate(-50%, -50%) scale(1); }
    }
    
    @keyframes annoyed {
        0% { transform: translate(-50%, -50%) rotate(0deg); }
        25% { transform: translate(-50%, -50%) rotate(-5deg); }
        75% { transform: translate(-50%, -50%) rotate(5deg); }
        100% { transform: translate(-50%, -50%) rotate(0deg); }
    }
    
    @keyframes wink {
        0% { transform: scaleY(1); }
        50% { transform: scaleY(0.1); }
        100% { transform: scaleY(1); }
    }
    
    @keyframes yawn {
        0% { transform: translate(-50%, -50%) scale(1); }
        50% { transform: translate(-50%, -50%) scale(1.05) rotate(-2deg); }
        100% { transform: translate(-50%, -50%) scale(1); }
    }
    
    @keyframes tail-wag-fast {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(30deg); }
        75% { transform: rotate(-30deg); }
    }
    
    @keyframes meow-pop {
        0% { 
            opacity: 0; 
            transform: translate(-50%, -50%) scale(0.5); 
        }
        50% { 
            opacity: 1; 
            transform: translate(-50%, -60%) scale(1.2); 
        }
        100% { 
            opacity: 0; 
            transform: translate(-50%, -80%) scale(1); 
        }
    }
    
    @keyframes action-pop {
        0% { 
            opacity: 0; 
            transform: translate(-50%, -50%) scale(0.8); 
        }
        20% { 
            opacity: 1; 
            transform: translate(-50%, -60%) scale(1.1); 
        }
        80% { 
            opacity: 1; 
            transform: translate(-50%, -60%) scale(1); 
        }
        100% { 
            opacity: 0; 
            transform: translate(-50%, -80%) scale(0.9); 
        }
    }
`;
document.head.appendChild(style);
