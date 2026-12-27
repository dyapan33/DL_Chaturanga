// Runs hexgrad/Kokoro-82M (onnx-community/Kokoro-82M-v1.0-ONNX) locally in the browser via WebGPU/WASM with automatic caching.
(function InitValexKokoroTts() {
    const Zero = 0;
    const One = 1;
    const Three = 3;
    const Five = 5;
    const DefaultSampleRate = 24000;
    const WavHeaderBytes = 44;
    const PcmMaxVal = 32767;
    const BitsPerSample = 16;
    const ChannelCount = One;
    const KokoroModelId = 'onnx-community/Kokoro-82M-v1.0-ONNX';
    const KokoroCdnUrls = [
        'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js',
        'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm',
        'https://esm.sh/kokoro-js@1.2.1'
    ];

    let ModelInstance = null;
    let LoadPromise = null;
    let LoadFailed = false;
    let LoadProgressPct = Zero;

    // Writes an ASCII string into a DataView at Offset.
    function WriteAscii(View, Offset, Text) {
        for (let Idx = Zero; Idx < Text.length; Idx += One) {
            View.setUint8(Offset + Idx, Text.charCodeAt(Idx));
        }
    }

    // Encodes mono Float32 PCM samples into a playable audio/wav Blob.
    function EncodeFloat32ToWavBlob(Samples, SampleRate) {
        const Rate = Number(SampleRate) || DefaultSampleRate;
        const DataLen = Samples.length * (BitsPerSample / 8);
        const Buffer = new ArrayBuffer(WavHeaderBytes + DataLen);
        const View = new DataView(Buffer);

        WriteAscii(View, Zero, 'RIFF');
        View.setUint32(4, 36 + DataLen, true);
        WriteAscii(View, 8, 'WAVE');
        WriteAscii(View, 12, 'fmt ');
        View.setUint32(16, 16, true);
        View.setUint16(20, One, true);
        View.setUint16(22, ChannelCount, true);
        View.setUint32(24, Rate, true);
        View.setUint32(28, Rate * ChannelCount * (BitsPerSample / 8), true);
        View.setUint16(32, ChannelCount * (BitsPerSample / 8), true);
        View.setUint16(34, BitsPerSample, true);
        WriteAscii(View, 36, 'data');
        View.setUint32(40, DataLen, true);

        let Cursor = WavHeaderBytes;
        for (let Idx = Zero; Idx < Samples.length; Idx += One) {
            const Clamped = Math.max(-One, Math.min(One, Samples[Idx]));
            View.setInt16(Cursor, Math.round(Clamped * PcmMaxVal), true);
            Cursor += 2;
        }

        return new Blob([Buffer], { type: 'audio/wav' });
    }

    // Dynamically imports kokoro-js from CDN with automatic fallback across mirrors.
    async function ImportKokoroModule() {
        for (let Idx = Zero; Idx < KokoroCdnUrls.length; Idx += One) {
            try {
                const Mod = await import(KokoroCdnUrls[Idx]);
                if (Mod && Mod.KokoroTTS) {
                    return Mod.KokoroTTS;
                }
            } catch (Error) {
                // Tries next CDN mirror cleanly.
            }
        }
        return null;
    }

    // Starts downloading and initializing Kokoro-82M (q8 quantized ONNX, cached by browser).
    function Preload() {
        if (ModelInstance) {
            return Promise.resolve(ModelInstance);
        }
        if (LoadFailed) {
            return Promise.resolve(null);
        }
        if (LoadPromise) {
            return LoadPromise;
        }

        LoadPromise = (async () => {
            try {
                const KokoroCtor = await ImportKokoroModule();
                if (!KokoroCtor) {
                    LoadFailed = true;
                    return null;
                }

                const Instance = await KokoroCtor.from_pretrained(KokoroModelId, {
                    dtype: 'q8',
                    device: 'wasm',
                    progress_callback: (Info) => {
                        if (Info && typeof Info.progress === 'number') {
                            LoadProgressPct = Math.round(Info.progress);
                        }
                    }
                });

                ModelInstance = Instance;
                LoadProgressPct = 100;
                if (typeof console !== 'undefined' && typeof console.info === 'function') {
                    console.info('[ValexKokoroTts] Kokoro-82M ready!');
                }
                return ModelInstance;
            } catch (Error) {
                LoadFailed = true;
                if (typeof console !== 'undefined' && typeof console.warn === 'function') {
                    console.warn('[ValexKokoroTts] Failed to load Kokoro-82M:', Error);
                }
                return null;
            } finally {
                LoadPromise = null;
            }
        })();

        return LoadPromise;
    }

    // Returns whether Kokoro-82M is loaded and ready for instant synthesis.
    function IsReady() {
        return Boolean(ModelInstance);
    }

    // Returns current model download/load percentage (0-100).
    function GetProgress() {
        return LoadProgressPct;
    }

    // Synthesizes Text using a Kokoro-82M voice ID and returns an audio/wav Blob (or null if not ready).
    async function SynthesizeBlob(Text, VoiceId, Speed) {
        if (!Text) {
            return null;
        }
        if (!ModelInstance) {
            Preload();
            return null;
        }

        try {
            const SafeVoice = String(VoiceId || 'af_heart');
            const SafeSpeed = Number(Speed) > Zero ? Number(Speed) : One;
            const Output = await ModelInstance.generate(String(Text), {
                voice: SafeVoice,
                speed: SafeSpeed
            });

            if (Output && typeof Output.toBlob === 'function') {
                return await Output.toBlob();
            }
            if (Output && Output.audio && Output.audio.length > Zero) {
                return EncodeFloat32ToWavBlob(Output.audio, Output.sampling_rate || DefaultSampleRate);
            }
        } catch (Error) {
            // Falls back gracefully to remote/browser speech.
        }
        return null;
    }

    // Exposes Kokoro-82M opt-in helper without auto-loading on the main UI thread (prevents frame lag).
    if (typeof window !== 'undefined') {
        window.ValexKokoroTts = {
            Preload,
            IsReady,
            GetProgress,
            SynthesizeBlob
        };
    }
})();
