let audioCtx;
let source;
let processor;
let isPlaying = false;

const params = {
    bits: 16,
    resample: 1,
    fold: 1
};

async function initAudio(file) {
    audioCtx = new AudioContext();
    const arrayBuffer = await file.arrayBuffer();
    const buffer = await audioCtx.decodeAudioData(arrayBuffer);

    source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    // Create a ScriptProcessor (The "Engine Room")
    // Buffer size: 4096 samples per calculation
    processor = audioCtx.createScriptProcessor(4096, 1, 1);

    processor.onaudioprocess = (e) => {
        const input = e.inputBuffer.getChannelData(0);
        const output = e.outputBuffer.getChannelData(0);
        
        // PARAMETER MATH
        const step = Math.pow(0.5, params.bits);
        let lastSample = 0;

        for (let i = 0; i < input.length; i++) {
            // 1. RE-SAMPLING (Downsampling / Aliasing)
            // We only update the sample every X counts
            if (i % params.resample === 0) {
                let sample = input[i];

                // 2. WAVEFOLDING
                // If sample exceeds threshold, fold it back
                while (Math.abs(sample) > params.fold) {
                    sample = (sample > 0) 
                        ? (params.fold - (sample - params.fold)) 
                        : (-params.fold - (sample + params.fold));
                }

                // 3. BITCRUSHING (Quantization)
                // Math: Round to the nearest grid step
                sample = step * Math.round(sample / step);
                
                lastSample = sample;
            }
            output[i] = lastSample;
        }
    };

    source.connect(processor);
    processor.connect(audioCtx.destination);
    source.start();
}

// UI HANDLERS
document.getElementById('audio-input').onchange = (e) => {
    if (e.target.files[0]) {
        initAudio(e.target.files[0]);
        document.getElementById('play-btn').classList.add('on');
    }
};

document.getElementById('bits').oninput = (e) => {
    params.bits = parseFloat(e.target.value);
    document.getElementById('bits-val').innerText = `${params.bits} bits`;
};

document.getElementById('resample').oninput = (e) => {
    params.resample = parseInt(e.target.value);
    document.getElementById('resample-val').innerText = `1:${params.resample}`;
};

document.getElementById('fold').oninput = (e) => {
    params.fold = parseFloat(e.target.value);
    document.getElementById('fold-val').innerText = (1 - params.fold).toFixed(2);
};