
/*
    Castle passcode enterer
    Only clickable buttons are used to enter the code.
    Change PASSCODE to set the required code.
*/
(function(){
    const PASSCODE = "1010"; // change this to the desired code (digits only)
    const MAXLEN = PASSCODE.length;

    const display = document.getElementById('codeDisplay');
    const pad = document.getElementById('pad');
    const status = document.getElementById('status');
    const leftGate = document.getElementById('leftGate');
    const rightGate = document.getElementById('rightGate');

    let entry = "";

    // create numeric keys and controls (1-9, 0, clear, back)
    const buttons = [
        '1','2','3',
        '4','5','6',
        '7','8','9',
        'clear','0','back'
    ];

    buttons.forEach(label=>{
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'key ' + (['clear','back'].includes(label) ? 'control' : '');
        btn.textContent = (label === 'clear' ? 'Clear' : label === 'back' ? '←' : label);
        btn.setAttribute('aria-pressed','false');
        btn.addEventListener('click', ()=>handleClick(label));
        pad.appendChild(btn);
    });

    function updateDisplay(){
        if(entry.length === 0){
            display.textContent = '• • • •'.slice(0, MAXLEN*2-1);
            return;
        }
        // show digits as small dots for secrecy but show last digit briefly
        const dots = Array.from({length:MAXLEN}, (_,i)=>(i<entry.length ? '•' : '·'));
        display.textContent = dots.join(' ');
    }

    function handleClick(key){
        status.textContent = '';
        if(key === 'clear'){
            entry = "";
            updateDisplay();
            return;
        }
        if(key === 'back'){
            entry = entry.slice(0,-1);
            updateDisplay();
            return;
        }
        // numeric
        if(entry.length >= MAXLEN) return; // ignore extras
        entry += key;
        updateDisplay();

        if(entry.length === MAXLEN){
            setTimeout(checkCode, 350); // small delay so user sees final state
        }
    }

    function checkCode(){
        if(entry === PASSCODE){
            unlock();
        } else {
            wrong();
        }
    }

    function wrong(){
        status.style.color = '#ff9b9b';
        status.textContent = 'The lock resists — that is not the day.';
        // shake display
        display.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}], {duration:420});
        entry = "";
        setTimeout(()=>{ updateDisplay(); status.textContent=''; }, 1000);
    }

    function unlock(){
        status.style.color = '#b7f1c7';
        status.textContent = 'The gates yield...';
        // open gates
        leftGate.classList.add('open-left');
        rightGate.classList.add('open-right');

        // reveal a subtle glow behind gates
        document.body.animate([{filter:'brightness(1)'},{filter:'brightness(1.12)'}], {duration:900, fill:'forwards'});

        // final message
        setTimeout(()=>{ status.textContent = 'Welcome.'; }, 900);
    }

    // initialize
    updateDisplay();

    // Prevent entering via keyboard (require clicks). But allow prevent default for keypresses.
    window.addEventListener('keydown', e=>{
        if(/^[0-9]$/.test(e.key) || e.key === 'Enter' || e.key === 'Backspace') {
            // ignore keyboard to enforce clicking
            e.preventDefault();
        }
    });
})();
