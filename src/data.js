window.PROJ=[
{id:'goquant',tr:'ml',t:'GoQuant trading engine',s:'Real-time crypto trading system',y:'2025',c:['#0d0d0d','#ffffff'],
 one:'Event-driven engine trading across exchanges in real time. 1st place.',
 k:[['400%','ROI'],['500+','live trades'],['<200ms','latency']],
 q:'Can a small, event-driven system trade profitably across several exchanges in real time?',
 b:'An event-driven trading engine connected to multiple exchanges through async WebSockets, built for the GoQuant competition.',
 f:'Turned $1K into $5K over 500+ live trades, a 400% return, with sub-200ms latency. Placed 1st.',
 st:['Python','asyncio','WebSockets','Event-driven']},
{id:'llm',tr:'ml',t:'LLM fine-tuning compendium',s:'23 workflows, 4 model families',y:'2025',c:['#2d2df5','#ffffff'],
 one:'Fine-tuning workflows from LoRA to RLHF, with 8, 4 and 2-bit quantization.',
 k:[['23','workflows'],['20B','largest model'],['2-bit','lowest quant']],
 q:'What does it actually take to fine-tune open LLMs on limited hardware?',
 b:'23 fine-tuning workflows across LLaMA-2, Falcon-7B, Mistral-7B and GPT-NeoX-20B, using LoRA, QLoRA, PEFT and RLHF, with 8, 4 and 2-bit quantization.',
 f:'A tracked, reproducible compendium: every run logged in MLflow so methods can be compared side by side.',
 st:['HuggingFace','LoRA','QLoRA','PEFT','RLHF','MLflow']},
{id:'diff',tr:'ml',t:'Stable Diffusion from scratch',s:'Architecture in plain PyTorch, v1.4 weights',y:'2025',c:['#f1efe8','#0d0d0d'],
 one:'CLIP, VAE, UNet and DDPM written in PyTorch, served as a full-stack studio.',
 k:[['4','parts rebuilt'],['15–20%','better fidelity'],['0','diffusion libs']],
 q:'How does a text-to-image diffusion model work, piece by piece?',
 b:'Wrote the Stable Diffusion architecture (CLIP text encoder, VAE, UNet, DDPM sampler) in plain PyTorch, loaded the v1.4 weights, and served it through a Flask API with a React studio for text-to-image and image-to-image.',
 f:'Tuned sampling gave 15–20% better fidelity than the default DDPM schedule.',
 st:['PyTorch','CLIP','VAE','UNet','DDPM']},
{id:'finsight',tr:'ml',t:'FinSight agent',s:'Autonomous AI trading agent',y:'2025',c:['#c6ff3d','#0a0a0a'],
 one:'A local LLM that watches a ticker list and issues trading signals.',
 k:[['16','tickers'],['5 min','scan interval'],['Local','LLM, no API']],
 q:'Can a local LLM run a useful, always-on market watch?',
 b:'A FastAPI service where a local LLM (Ollama) scans a 16-ticker watchlist every 5 minutes and issues BUY, SELL or HOLD with stop-loss monitoring, trading through Alpaca.',
 f:'A self-hosted agent packaged in Docker, with no paid model API in the loop.',
 st:['FastAPI','Ollama','Alpaca','Docker']},
{id:'mammo',tr:'medical',t:'Confident but wrong',s:'Mammography under domain shift',y:'2026',c:['#2d2df5','#ffffff'],
 one:'When mammography models move hospitals, accuracy drops but confidence does not.',
 k:[['0.781→0.612','AUROC under shift'],['0.29–0.33','overconfidence'],['0.302→0.115','ECE, 100 labels']],
 q:'Can label-free signals tell us when a mammography classifier is failing on a new hospital’s data?',
 b:'Trained on VinDr-Mammo, tested on CBIS-DDSM and CMMD. Benchmarked softmax confidence, ensembles, MC-dropout, Mahalanobis, Grad-CAM disagreement and DoC/ATC accuracy estimators.',
 f:'AUROC fell from 0.781 to 0.612 and 0.658 while confidence exceeded accuracy by 0.29–0.33. Label-free estimators overestimated accuracy by 0.17–0.34. 100 target labels fixed calibration but not error ranking. Under review at ISBI 2027.',
 st:['PyTorch','ResNet-50','EfficientNet-B0','Grad-CAM']},
{id:'gaze',tr:'medical',t:'ASD screening by gaze',s:'Eye tracking, published at CERC 2026',y:'2026',c:['#0d0d0d','#ffffff'],
 one:'A leakage-free, confound-aware pipeline for autism screening from eye tracking.',
 k:[['0.840','best AUC'],['7','model families'],['4','artefacts removed']],
 q:'Which gaze features genuinely separate ASD from controls, once confounds are removed?',
 b:'A participant-level LOOCV pipeline (N=57) benchmarking 7 model families, with a duration-confound audit and cross-model SHAP.',
 f:'Best AUC 0.840 [95% CI 0.722, 0.931]. The audit removed 4 artefactual features; SHAP flagged gaze-dispersion biomarkers (Cohen’s d 1.29–1.47). Published at CERC 2026.',
 st:['scikit-learn','SHAP','LOOCV']},
{id:'hand',tr:'medical',t:'The timestamp knew',s:'Auditing ASD handwriting screening',y:'2026',c:['#f1efe8','#0d0d0d'],
 one:'The features that "explained" diagnosis were explaining when the data was collected.',
 k:[['817','images'],['56','features'],['1.00','AUC, timestamp only']],
 q:'Are interpretable handwriting features detecting autism, or the acquisition process?',
 b:'A 56-feature interpretable pipeline over 817 images with a 5-method attribution consensus (SHAP, LIME, ELI5 and others), ablations and a planted-feature control.',
 f:'Acquisition date was perfectly collinear with diagnosis: a timestamp-only model scores AUC 1.00, so accuracy claims cannot be read as diagnostic. Under review at AISTATS 2027.',
 st:['scikit-learn','SHAP','LIME','ELI5','BiLSTM']},
{id:'backtest',tr:'ml',t:'NexusQuant backtester',s:'Event-driven backtesting engine',y:'2026',c:['#0a0a0a','#c6ff3d'],
 one:'Bar-by-bar backtesting with zero look-ahead bias, slippage and commission modelling.',
 k:[['0','look-ahead bias'],['4','built-in strategies'],['5','risk metrics']],
 q:'How do you test a trading strategy so the backtest does not lie?',
 b:'A queue-based event loop (bar, signal, order, fill) that processes data bar by bar, with slippage, commission tiers, leverage up to 10x, stop-loss and take-profit, and drawdown caps. Market regime detection with ADX and ATR; momentum, mean-reversion, RSI/MACD and an ML-ready alpha model built in.',
 f:'A dashboard with equity curve, drawdown, monthly return heatmaps and CAGR, Sharpe, Sortino, Calmar and expectancy, plus an in-browser editor for custom strategies on any yfinance ticker.',
 st:['Python','yfinance','Event-driven','Pandas']},
{id:'scifact',tr:'medical',t:'Calibrated claim checker',s:'Biomedical claim verification on SciFact',y:'2026',c:['#f1efe8','#2d2df5'],
 one:'Retrieve, re-rank and verify biomedical claims, and abstain when unsure.',
 k:[['0.926','recall@20, BM25'],['0.676','recall@1'],['300','dev claims']],
 q:'Does an automated fact-checker for scientific claims know when it is wrong?',
 b:'BM25 retrieves 20 abstracts, a MiniLM cross-encoder re-ranks to 3, and a zero-shot DeBERTa-v3 NLI model labels each claim SUPPORT, CONTRADICT or NOT ENOUGH INFO. Temperature scaling is fitted on the train split only, then the system abstains below a confidence threshold.',
 f:'BM25 finds all gold evidence for 67.6% of dev claims at k=1 and 92.6% at k=20. The verification, calibration and risk-coverage runs are set up and not yet reported.',
 st:['BM25','Cross-encoder','DeBERTa-v3 NLI','Calibration']},
{id:'moonshot',tr:'ml',t:'Moonshot review intelligence',s:'Amazon India luggage market dashboard',y:'2026',c:['#c6ff3d','#0a0a0a'],
 one:'Scraped reviews turned into sentiment, aspect scores and plain-language search.',
 k:[['2','sentiment models'],['Aspect','level scoring'],['Semantic','review search']],
 q:'What do customers actually say about each luggage brand, and about which parts?',
 b:'A Playwright and Serper discovery layer scrapes products and reviews; a pipeline scores sentiment with VADER and RoBERTa and breaks it down by aspect (wheels, handles, quality). A FastAPI backend feeds a React and Recharts dashboard.',
 f:'"Ask the Reviews" answers a plain question with the closest reviews across brands and their positive, neutral and negative split.',
 st:['Playwright','RoBERTa','VADER','FastAPI','React']},
{id:'coach',tr:'ml',t:'AI coding coach',s:'Pattern detection and code review for DSA practice',y:'2026',c:['#2d2df5','#ffffff'],
 one:'Names the pattern, reviews your code with the AST, and picks what to practise next.',
 k:[['11','patterns detected'],['56','problem bank'],['0.446','LOO accuracy, TF-IDF']],
 q:'Can a small tool coach algorithm practice like a mentor, without running your code?',
 b:'Static review with Python\'s ast module (loop nesting, recursion, rough complexity), pattern detection from code signals and from text via k-NN over sentence-transformer embeddings, and a hint ladder. Follow-up questions go to a local Ollama model grounded in the review.',
 f:'Leave-one-out pattern accuracy of 0.446 with TF-IDF against a 0.107 majority baseline, plus XP, ranks and badges so practice adds up.',
 st:['FastAPI','Python ast','sentence-transformers','Ollama']},
{id:'gpt',tr:'ml',t:'GPT from scratch',s:'Every layer written by hand',y:'2026',c:['#f1efe8','#0a0a0a'],
 one:'From gradient descent and backprop up to a working GPT with a KV-cache.',
 k:[['BPE','tokenizer'],['GQA','attention'],['KV','cache inference']],
 q:'Can I build a GPT end to end from the primitives up?',
 b:'Neurons, backprop and MLPs first, then embeddings, positional encoding, self- and multi-head attention, layer, batch and RMS norm, transformer blocks and the GPT model, with a BPE tokenizer, data loader, training loop and generation.',
 f:'A complete, trainable GPT assembled from code written while completing the NeetCode ML course.',
 st:['Python','PyTorch','BPE','KV-cache']},
{id:'tumor',tr:'medical',t:'Synthetic brain tumours',s:'3D tumour generation for MRI augmentation',y:'2026',c:['#0a0a0a','#ffffff'],
 one:'Plausible 3D tumours blended into real MRI volumes for training data.',
 k:[['3D','MRI volumes'],['3','neuro-imaging libs'],['Plotly','3D viewer']],
 q:'How do you get more tumour examples when labelled MRI is scarce?',
 b:'Morphological operations, Gaussian smoothing and deformation shape a tumour region, then intensity blending fuses it into a real MRI volume, using ANTs, NiBabel and Nilearn.',
 f:'Synthetic volumes for segmentation, detection and robustness experiments, with interactive 3D views in Plotly. Used to augment the MLUNet-CBAM work.',
 st:['ANTs','NiBabel','Nilearn','Plotly']},
{id:'brats',tr:'medical',t:'MLUNet-CBAM',s:'Brain tumour grading with XAI',y:'2024',c:['#c6ff3d','#0a0a0a'],
 one:'Attention U-Net that grades gliomas from MRI, with measured explanations.',
 k:[['LGG/HGG','grading'],['2','MRI modalities'],['3D','synthetic tumours']],
 q:'Can attention make a tumour-grading network both stronger and easier to explain?',
 b:'An attention-enhanced multi-level U-Net with CBAM for LGG vs HGG grading on BraTS 2020 (FLAIR, T1ce), plus a 3D synthetic tumour generator for augmentation.',
 f:'Quantitative XAI evaluation of the attention maps; built alongside the MICCAI BraTS 2024 challenge.',
 st:['PyTorch','U-Net','CBAM','NiBabel','Nilearn']}
];

window.PAPERS=[
{id:'isbi',proj:'mammo',repo:'mammography-reliability-shift',title:'Confident but Wrong: Label-Free Reliability Signals in Mammography Classification under Composite Domain-and-Task Shift',
 authors:'Shreyansh Singh, P. Yogarajah',venue:'ISBI 2027',status:'Under review',
 abs:'Mammography classifiers are trained at one site and deployed at others, where both the population and the task definition can change. We ask whether label-free signals can warn that a model is failing. Training on VinDr-Mammo and testing on CBIS-DDSM and CMMD, we benchmark softmax confidence, deep ensembles, MC-dropout, Mahalanobis distance, Grad-CAM disagreement and DoC/ATC accuracy estimators. Under shift, AUROC falls from 0.781 to 0.612 and 0.658 while confidence exceeds accuracy by 0.29–0.33, and label-free estimators overestimate accuracy by 0.17–0.34. One hundred labelled target images repair calibration (ECE 0.302 to 0.115) but not the ranking of errors, so a confident model is not a reliable one.',
 res:[['AUROC, source (VinDr-Mammo)','0.781'],['AUROC, CBIS-DDSM / CMMD','0.612 / 0.658'],['Confidence minus accuracy','0.29–0.33'],['Label-free overestimate of accuracy','0.17–0.34'],['ECE before / after 100 target labels','0.302 / 0.115']],
 cap:'AUROC on the source test set and on two shifted target sets. The dashed line marks chance (0.5).',
 bib:'@unpublished{singh2027confident,\n  title  = {Confident but Wrong: Label-Free Reliability Signals in Mammography Classification under Composite Domain-and-Task Shift},\n  author = {Singh, Shreyansh and Yogarajah, P.},\n  note   = {Under review at ISBI 2027},\n  year   = {2027}\n}'},
{id:'cerc',proj:'gaze',repo:'asd-gaze-confound-screening',pdf:'papers/cerc-2026-confound-aware-gaze-asd.pdf',title:'Confound-Aware Gaze Feature Engineering for ASD Screening via Eye Tracking',
 authors:'Shreyansh Singh, M. J. Syed, P. Yogarajah',venue:'CERC 2026',status:'Published',
 abs:'Eye tracking is a promising route to autism (ASD) screening, but small cohorts make leakage and confounds easy to miss. We build a leakage-free pipeline with participant-level leave-one-out cross-validation (N = 57) and benchmark seven model families. A duration-confound audit removes four artefactual features, and cross-model SHAP identifies gaze-dispersion biomarkers with large effect sizes (Cohen’s d 1.29–1.47). The best model reaches AUC 0.840 (95% CI 0.722–0.931).',
 res:[['Participants','57'],['Validation','Participant-level LOOCV'],['Model families compared','7'],['Artefactual features removed','4'],['Best AUC (95% CI)','0.840 (0.722–0.931)'],['Biomarker effect size','d = 1.29–1.47']],
 cap:'Best model AUC with its 95% confidence interval, against chance (0.5).',
 bib:'@inproceedings{singh2026gaze,\n  title     = {Confound-Aware Gaze Feature Engineering for ASD Screening via Eye Tracking},\n  author    = {Singh, Shreyansh and Syed, Muslim Jameel and Yogarajah, Pratheepan},\n  booktitle = {CERC},\n  year      = {2026}\n}'},
{id:'aistats',proj:'hand',repo:'asd-handwriting-acquisition-audit',title:'When Explainable Features Explain the Acquisition Process: Auditing Acquisition Confounding in ASD Handwriting Screening',
 authors:'Shreyansh Singh, et al.',venue:'AISTATS 2027',status:'Under review',
 abs:'Interpretable models for ASD screening from handwriting report high accuracy and plausible explanations. We build a 56-feature interpretable pipeline over 817 images with a five-method attribution consensus (including SHAP, LIME and ELI5), ablations and a planted-feature control, which shows that audit stages are not interchangeable. A timestamp audit then finds that acquisition date is perfectly collinear with diagnosis: a model given only the timestamp reaches AUC 1.00. The features are explaining how and when the data was collected, so accuracy claims on this data cannot be read as diagnostic.',
 res:[['Images','817'],['Interpretable features','56'],['Attribution methods in consensus','5'],['AUC from acquisition timestamp alone','1.00']],
 cap:'A model that sees only the acquisition timestamp separates the classes perfectly. The dashed line marks chance (0.5).',
 bib:'@unpublished{singh2027acquisition,\n  title  = {When Explainable Features Explain the Acquisition Process: Auditing Acquisition Confounding in ASD Handwriting Screening},\n  author = {Singh, Shreyansh and others},\n  note   = {Under review at AISTATS 2027},\n  year   = {2027}\n}'},
{id:'grade',proj:'brats',repo:'glioma-attention-grading-audit',title:'Right Place, Wrong Reason: Decoder Attention Localizes the Glioma but Does Not Explain Its Grade',
 authors:'Shreyansh Singh',venue:'Manuscript 2026',status:'Coming soon',
 abs:'Attention trained by an auxiliary loss can look like an explanation while being causally disconnected from the decision it accompanies. We audit four explanation methods for glioma grading (LGG vs. HGG) on 368 BraTS 2020 cases, using a multi-task 3D U-Net whose attention-gated decoder is trained by the segmentation loss alone and sits off the grading path. The decoder gate localizes the tumor well (Dice 0.754), but raw FLAIR intensity alone scores 0.685, and an on-path CBAM attention map localizes worse than raw FLAIR (Dice 0.396). Replacing the tumor with healthy-looking tissue lowers AUC from 0.841 to 0.698, so the classifier does depend on the tumor, a pattern that also holds on an external cohort (UCSF-PDGM, 501 cases). We read the gate as a tumor locator, not as an explanation of the grade.',
 res:[['Cases (BraTS 2020 / UCSF-PDGM)','368 / 501'],['Decoder gate Dice vs. raw FLAIR','0.754 / 0.685'],['On-path CBAM attention Dice','0.396'],['Grading AUC, tumor replaced','0.841 to 0.698']],
 bib:'@unpublished{singh2026rightplace,\n  title  = {Right Place, Wrong Reason: Decoder Attention Localizes the Glioma but Does Not Explain Its Grade},\n  author = {Singh, Shreyansh},\n  note   = {Manuscript},\n  year   = {2026}\n}'},
{id:'freq',proj:null,repo:'glioma-frequency-segmentation-audit',title:'Does Frequency Help? A Matched-Control Audit of Wavelet and Fourier Blocks in 3D Glioma Segmentation',
 authors:'Shreyansh Singh',venue:'Manuscript 2026',status:'Coming soon',
 abs:'Frequency-domain blocks (wavelet stems, global Fourier filters) are widely proposed for brain-tumor segmentation, usually without a control with the same parameter budget. We build such a control for an undecimated Haar front-end (against fixed random filters) and a GLFNet-style global/local filter block (against an all-local twin), with all five models sharing data, folds, schedule and loss on BraTS 2020 (368 cases, 5 folds). Under a decision rule fixed before the run, no frequency variant helps: the GLFNet-style block is worse than the plain reference and the Haar front-end is indistinguishable from it. Band-removal tests show all models rely on the same low-to-mid bands, and wavelet attribution maps fail sanity checks against a randomized network and raw FLAIR intensity.',
 res:[['Cases / folds','368 / 5'],['GLFNet-style block, whole-tumor Dice change','-0.0098 [-0.0132, -0.0065]'],['Haar front-end, whole-tumor Dice change','-0.0007 [-0.0044, 0.0028]'],['External cohort (UCSF-PDGM)','501 cases']],
 bib:'@unpublished{singh2026frequency,\n  title  = {Does Frequency Help? A Matched-Control Audit of Wavelet and Fourier Blocks in 3D Glioma Segmentation},\n  author = {Singh, Shreyansh},\n  note   = {Manuscript},\n  year   = {2026}\n}'}
];

/* Figures: SVG drawn from resume numbers. ill:true marks a diagram or illustration rather than a data plot. */
{
const B='#2d2df5',O='#ff4d2e',F='font-family="Inter,sans-serif"';
const svg=(b,h=240)=>`<svg viewBox="0 0 400 ${h}" role="img" ${F} style="width:100%;height:auto;display:block">${b}</svg>`;
function vbars(items,lo,hi){
  const L=46,R=14,T=24,Bt=52,pw=400-L-R,ph=240-T-Bt,y=v=>T+ph*(1-(v-lo)/(hi-lo));let s='';
  for(let v=lo;v<=hi+1e-9;v+=.1){s+=`<line x1="${L}" x2="${400-R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity=".15"/><text x="${L-8}" y="${y(v)+4}" font-size="11" text-anchor="end" fill="currentColor" fill-opacity=".7">${v.toFixed(1)}</text>`}
  s+=`<line x1="${L}" x2="${400-R}" y1="${y(.5)}" y2="${y(.5)}" stroke="currentColor" stroke-dasharray="4 4"/>`;
  const n=items.length,bw=Math.min(70,pw/n*.5);
  items.forEach(([lab,v,c],i)=>{const cx=L+pw*(i+.5)/n;
    s+=`<rect x="${cx-bw/2}" y="${y(v)}" width="${bw}" height="${y(lo)-y(v)}" fill="${c}" rx="2"/><text x="${cx}" y="${y(v)-7}" font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">${v.toFixed(v===1?2:3)}</text>`;
    lab.split('|').forEach((l,j)=>s+=`<text x="${cx}" y="${240-Bt+18+j*14}" font-size="11.5" text-anchor="middle" fill="currentColor">${l}</text>`)});
  s+=`<text x="12" y="${T+ph/2}" font-size="11" fill="currentColor" transform="rotate(-90 12 ${T+ph/2})" text-anchor="middle">AUROC</text>`;
  return svg(s);
}
function flow(nodes,note){
  const n=nodes.length,gap=12,w=(400-24-gap*(n-1))/n;let s='';
  nodes.forEach((t,i)=>{const x=12+i*(w+gap),hot=i===n-1;
    s+=`<rect x="${x}" y="78" width="${w}" height="74" rx="8" fill="${hot?B:'none'}" stroke="${hot?B:'currentColor'}" stroke-width="1.5"/>`;
    t.split('|').forEach((l,j,a)=>s+=`<text x="${x+w/2}" y="${115+(j-(a.length-1)/2)*14}" font-size="11.5" text-anchor="middle" fill="${hot?'#fff':'currentColor'}" ${j===0?'font-weight="600"':''}>${l}</text>`);
    if(i<n-1)s+=`<path d="M${x+w+2} 115 l${gap-4} 0 m-5 -4 l5 4 l-5 4" stroke="currentColor" fill="none" stroke-width="1.5"/>`});
  s+=`<text x="200" y="190" font-size="12" text-anchor="middle" fill="currentColor" fill-opacity=".8">${note}</text>`;
  return svg(s);
}
window.FIG={
 mammo:{ill:false,svg:()=>vbars([['VinDr-Mammo|(source)',.781,B],['CBIS-DDSM|(target)',.612,O],['CMMD|(target)',.658,O]],.5,.8)},
 hand:{ill:false,svg:()=>vbars([['Timestamp-only|model',1,O]],.5,1)},
 gaze:{ill:false,svg:()=>{const x=v=>40+(v-.5)/.5*330;let s='';
   for(let v=.5;v<=1.001;v+=.1)s+=`<line x1="${x(v)}" x2="${x(v)}" y1="50" y2="170" stroke="currentColor" stroke-opacity=".15"/><text x="${x(v)}" y="190" font-size="11" text-anchor="middle" fill="currentColor" fill-opacity=".7">${v.toFixed(1)}</text>`;
   s+=`<line x1="${x(.5)}" x2="${x(.5)}" y1="50" y2="170" stroke="currentColor" stroke-dasharray="4 4"/><text x="${x(.5)+6}" y="62" font-size="11" fill="currentColor">chance</text>`;
   s+=`<line x1="${x(.722)}" x2="${x(.931)}" y1="110" y2="110" stroke="${B}" stroke-width="3"/><line x1="${x(.722)}" x2="${x(.722)}" y1="100" y2="120" stroke="${B}" stroke-width="3"/><line x1="${x(.931)}" x2="${x(.931)}" y1="100" y2="120" stroke="${B}" stroke-width="3"/>`;
   s+=`<circle cx="${x(.84)}" cy="110" r="8" fill="${B}"/><text x="${x(.84)}" y="90" font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">AUC 0.840</text>`;
   s+=`<text x="${x(.722)}" y="140" font-size="11" text-anchor="middle" fill="currentColor">0.722</text><text x="${x(.931)}" y="140" font-size="11" text-anchor="middle" fill="currentColor">0.931</text>`;
   s+=`<text x="${x(.75)}" y="222" font-size="11" text-anchor="middle" fill="currentColor">AUC, participant-level LOOCV (N = 57)</text>`;return svg(s)}},
 brats:{ill:true,svg:()=>svg(`<defs><radialGradient id="bt1" cx="50%" cy="46%" r="55%"><stop offset="0" stop-color="#9a9a9a"/><stop offset=".55" stop-color="#4a4a4a"/><stop offset=".9" stop-color="#1b1b1b"/><stop offset="1" stop-color="#0b0b0b"/></radialGradient><radialGradient id="bt2"><stop offset="0" stop-color="#fff3a0"/><stop offset=".35" stop-color="#ffb020"/><stop offset=".7" stop-color="${O}" stop-opacity=".8"/><stop offset="1" stop-color="${O}" stop-opacity="0"/></radialGradient></defs>
  <rect width="400" height="240" fill="#050607"/><ellipse cx="150" cy="122" rx="92" ry="104" fill="url(#bt1)"/><path d="M150 22 C146 80 154 160 150 226" stroke="#111" stroke-width="3" fill="none"/>
  <circle cx="184" cy="96" r="36" fill="url(#bt2)"/><line x1="184" y1="96" x2="268" y2="70" stroke="#fff" stroke-width="1.2"/>
  <text x="274" y="66" font-size="13" font-weight="600" fill="#fff">Tumour region</text><text x="274" y="84" font-size="11" fill="#c9c9c9">attention overlay</text>
  <text x="274" y="140" font-size="13" font-weight="600" fill="#fff">LGG vs HGG</text><text x="274" y="158" font-size="11" fill="#c9c9c9">FLAIR + T1ce, BraTS 2020</text>`)},
 goquant:{ill:true,svg:()=>flow(['Exchanges|several venues','Async|WebSockets','Event-driven|engine','Orders|< 200 ms'],'1st place · 500+ live trades · 400% ROI')},
 diff:{ill:true,svg:()=>flow(['Prompt','CLIP|text encoder','UNet + DDPM|denoising loop','VAE|decoder','Image'],'Every stage written in plain PyTorch')},
 finsight:{ill:true,svg:()=>flow(['Watchlist|16 tickers','Local LLM|Ollama','Signal|buy · sell · hold','Alpaca|+ stop-loss'],'Runs every 5 minutes · FastAPI in Docker')},
 llm:{ill:true,svg:()=>{let s='';const row=(y,lab,items,c)=>{s+=`<text x="12" y="${y+19}" font-size="11.5" font-weight="600" fill="currentColor">${lab}</text>`;let x=104;items.forEach(t=>{const w=t.length*6.6+18;s+=`<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="none" stroke="${c}" stroke-width="1.5"/><text x="${x+w/2}" y="${y+18}" font-size="11.5" text-anchor="middle" fill="currentColor">${t}</text>`;x+=w+6})};
   row(14,'Models',['LLaMA-2','Falcon-7B','Mistral-7B','GPT-NeoX-20B'],'currentColor');row(58,'Methods',['LoRA','QLoRA','PEFT','RLHF'],'currentColor');row(102,'Quantization',['8-bit','4-bit','2-bit'],'currentColor');
   s+=`<path d="M200 140 v26 m-5 -6 l5 6 l5 -6" stroke="currentColor" fill="none" stroke-width="1.5"/><rect x="104" y="172" width="192" height="46" rx="8" fill="${B}"/><text x="200" y="192" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">23 workflows</text><text x="200" y="208" font-size="11" text-anchor="middle" fill="#fff">tracked in MLflow</text>`;return svg(s)}}
};
}
