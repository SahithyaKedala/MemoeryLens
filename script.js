document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('dropZone');
    const mediaInput = document.getElementById('mediaInput');
    const previewContainer = document.getElementById('previewContainer');
    const generateBtn = document.getElementById('generateBtn');
    const resultSection = document.getElementById('resultSection');
    const resultContent = document.getElementById('resultContent');
    const copyBtn = document.getElementById('copyBtn');
    const btnText = generateBtn.querySelector('.btn-text');
    const btnLoader = generateBtn.querySelector('.btn-loader');
    
    const previewGrid = document.getElementById('previewGrid');
    const addMoreBtn = document.getElementById('addMoreBtn');
    const removeAllBtn = document.getElementById('removeAllBtn');

    let currentFiles = [];

    // Handle drag and drop
    dropZone.addEventListener('click', () => mediaInput.click());

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        
        if (e.dataTransfer.files.length) {
            handleFiles(Array.from(e.dataTransfer.files));
        }
    });

    mediaInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFiles(Array.from(e.target.files));
        }
    });

    addMoreBtn.addEventListener('click', () => mediaInput.click());

    function handleFiles(files) {
        let added = 0;
        for (const file of files) {
            if (currentFiles.length >= 5) {
                alert('You can only upload up to 5 files at once.');
                break;
            }
            if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
                alert(`File ${file.name} is not an image or video.`);
                continue;
            }
            currentFiles.push(file);
            added++;
        }

        if (added > 0) {
            updatePreviews();
        }
    }

    function updatePreviews() {
        if (currentFiles.length === 0) {
            previewContainer.classList.add('hidden');
            dropZone.classList.remove('hidden');
            generateBtn.disabled = true;
            resultSection.classList.add('hidden');
            previewGrid.innerHTML = '';
            mediaInput.value = '';
            return;
        }

        previewGrid.innerHTML = '';
        dropZone.classList.add('hidden');
        previewContainer.classList.remove('hidden');
        generateBtn.disabled = false;

        currentFiles.forEach((file, index) => {
            const fileURL = URL.createObjectURL(file);
            const wrapper = document.createElement('div');
            wrapper.className = 'preview-wrapper';

            if (file.type.startsWith('image/')) {
                const img = document.createElement('img');
                img.src = fileURL;
                wrapper.appendChild(img);
            } else {
                const video = document.createElement('video');
                video.src = fileURL;
                video.controls = true;
                wrapper.appendChild(video);
            }

            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-btn';
            removeBtn.title = 'Remove media';
            removeBtn.textContent = '×';
            removeBtn.onclick = () => removeFileFromList(index);
            wrapper.appendChild(removeBtn);

            previewGrid.appendChild(wrapper);
        });

        // Toggle add more button state
        addMoreBtn.disabled = currentFiles.length >= 5;
        if (currentFiles.length >= 5) {
            addMoreBtn.style.opacity = '0.5';
            addMoreBtn.style.cursor = 'not-allowed';
        } else {
            addMoreBtn.style.opacity = '1';
            addMoreBtn.style.cursor = 'pointer';
        }
    }

    function removeFileFromList(index) {
        currentFiles.splice(index, 1);
        updatePreviews();
    }

    removeAllBtn.addEventListener('click', () => {
        currentFiles = [];
        updatePreviews();
    });

    generateBtn.addEventListener('click', async () => {
        if (currentFiles.length === 0) return;

        const selectedAction = document.querySelector('input[name="ai_action"]:checked').value;

        // UI Loading state
        btnText.classList.add('hidden');
        btnLoader.classList.remove('hidden');
        generateBtn.disabled = true;
        resultSection.classList.add('hidden');

        try {
            const formData = new FormData();
            currentFiles.forEach(file => {
                formData.append('media', file);
            });
            formData.append('action', selectedAction);

            const response = await fetch('/api/generate', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                resultContent.textContent = data.result;
            } else {
                resultContent.textContent = 'Error: ' + (data.error || 'Failed to generate content.');
            }
        } catch (error) {
            console.error('API Error:', error);
            resultContent.textContent = 'Error: Could not reach the server.';
        }

        // UI Reset state
        btnText.classList.remove('hidden');
        btnLoader.classList.add('hidden');
        generateBtn.disabled = false;
        resultSection.classList.remove('hidden');
    });

    copyBtn.addEventListener('click', () => {
        const text = resultContent.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const originalIcon = copyBtn.textContent;
            copyBtn.textContent = '✅';
            setTimeout(() => {
                copyBtn.textContent = originalIcon;
            }, 2000);
        });
    });

    // ── Text-to-Speech ──────────────────────────────────────────────
    const ttsPlayer   = document.getElementById('ttsPlayer');
    const ttsPlayBtn  = document.getElementById('ttsPlayBtn');
    const ttsPauseBtn = document.getElementById('ttsPauseBtn');
    const ttsStopBtn  = document.getElementById('ttsStopBtn');
    const ttsSpeed    = document.getElementById('ttsSpeed');
    const ttsProgress = document.getElementById('ttsProgress');
    const resultLabel = document.getElementById('resultLabel');

    let utterance = null;
    let isSpeaking = false;
    let isPaused   = false;
    let progressInterval = null;

    function resetTTS() {
        window.speechSynthesis.cancel();
        isSpeaking = false;
        isPaused   = false;
        clearInterval(progressInterval);
        ttsProgress.style.width = '0%';
        ttsPlayBtn.textContent  = '▶ Listen';
        ttsPlayBtn.disabled     = false;
        ttsPauseBtn.disabled    = true;
        ttsPauseBtn.textContent = '⏸ Pause';
        ttsStopBtn.disabled     = true;
    }

    // Show TTS player only for story results
    function showTTSIfStory(action) {
        if (action === 'story' || action === 'caption' || action === 'analyze') {
            ttsPlayer.classList.remove('hidden');
            resetTTS();
        } else {
            ttsPlayer.classList.add('hidden');
            resetTTS();
        }
    }

    ttsPlayBtn.addEventListener('click', () => {
        const text = resultContent.textContent.trim();
        if (!text) return;

        if (isPaused) {
            window.speechSynthesis.resume();
            isPaused = false;
            isSpeaking = true;
            ttsPlayBtn.textContent  = '▶ Playing…';
            ttsPlayBtn.disabled     = true;
            ttsPauseBtn.textContent = '⏸ Pause';
            ttsPauseBtn.disabled    = false;
            return;
        }

        resetTTS();

        utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = parseFloat(ttsSpeed.value);
        utterance.lang = 'en-US';

        // Animate progress bar
        const words      = text.split(' ').length;
        const totalMs    = (words / (utterance.rate * 2.5)) * 1000;
        const startTime  = Date.now();

        progressInterval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const pct     = Math.min((elapsed / totalMs) * 100, 98);
            ttsProgress.style.width = pct + '%';
        }, 200);

        utterance.onstart = () => {
            isSpeaking          = true;
            ttsPlayBtn.textContent  = '▶ Playing…';
            ttsPlayBtn.disabled     = true;
            ttsPauseBtn.disabled    = false;
            ttsStopBtn.disabled     = false;
        };

        utterance.onend = () => {
            clearInterval(progressInterval);
            ttsProgress.style.width = '100%';
            setTimeout(resetTTS, 600);
        };

        utterance.onerror = resetTTS;

        window.speechSynthesis.speak(utterance);
    });

    ttsPauseBtn.addEventListener('click', () => {
        if (isSpeaking && !isPaused) {
            window.speechSynthesis.pause();
            isPaused   = true;
            isSpeaking = false;
            clearInterval(progressInterval);
            ttsPauseBtn.textContent = '▶ Resume';
            ttsPlayBtn.textContent  = '▶ Resume';
            ttsPlayBtn.disabled     = false;
        }
    });

    ttsStopBtn.addEventListener('click', resetTTS);

    // Update TTS player visibility when action result arrives
    // (hooked into generateBtn click — see override below)
    const _origGenerateClick = generateBtn.onclick;
    generateBtn.addEventListener('click', () => {
        // Hide TTS while loading
        ttsPlayer.classList.add('hidden');
    });

    // Observe resultSection becoming visible to show TTS
    const observer = new MutationObserver(() => {
        if (!resultSection.classList.contains('hidden')) {
            const action = document.querySelector('input[name="ai_action"]:checked').value;
            showTTSIfStory(action);
        }
    });
    observer.observe(resultSection, { attributes: true, attributeFilter: ['class'] });
    // ── End TTS ─────────────────────────────────────────────────────
});
