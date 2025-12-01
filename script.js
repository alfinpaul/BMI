// DOM refs
  const ageEl = document.getElementById('age');
  const heightEl = document.getElementById('height');
  const weightEl = document.getElementById('weight');
  const ageVal = document.getElementById('ageVal');
  const heightVal = document.getElementById('heightVal');
  const weightVal = document.getElementById('weightVal');
  const maleBtn = document.getElementById('male');
  const femaleBtn = document.getElementById('female');
  const resetBtn = document.getElementById('resetBtn');
  const bmiNumber = document.getElementById('bmiNumber');
  const bmiCategory = document.getElementById('bmiCategory');
  const bmiTips = document.getElementById('bmiTips');
 

  // state
  let gender = 'male';
  let chart;

  // Highcharts gauge init (solid gauge-like look with needle)
  chart = Highcharts.chart('gauge', Highcharts.merge({
    chart: { type: 'gauge', backgroundColor: 'transparent', style: { fontFamily: 'Poppins' } },
    title: null,
    pane: {
      startAngle: -120,
      endAngle: 120,
      background: [{
        outerRadius: '112%',
        innerRadius: '88%',
        backgroundColor: 'rgba(255,255,255,0.02)',
        borderWidth: 0
      }]
    },
    yAxis: {
      min: 10,
      max: 40,
      tickPixelInterval: 30,
      labels: { distance: 15 },
   plotBands: [
  { from: 10, to: 18.5, color: '#4aa3ff' },   // underweight = soft blue
  { from: 18.5, to: 24.9, color: '#20d974' }, // normal = healthy green
  { from: 25, to: 29.9, color: '#ffbb33' },   // overweight = amber
  { from: 30, to: 40, color: '#ff4444' }      // obese = red
]

    },
    tooltip: { enabled: false },
    plotOptions: {
      gauge: {
        dial: {
          radius: '95%',
           backgroundColor: '#00eaff', 
          rearLength: '0%',
          baseWidth: 10,
          topWidth: 2
        }
      }
    },
    credits: { enabled: false },
    series: [{
      name: 'BMI',
      data: [22],
      dataLabels: { enabled: false }
    }]
  }));

  // helper: determine category & tips
  function categoryFor(bmi){
    if (bmi < 18.5) return { name:'Underweight', color:'#2bb7ff', tips:'Consider nutrient-rich foods and strength training.' };
    if (bmi < 25) return { name:'Normal', color:'#37d96b', tips:'Great — maintain your balanced lifestyle.' };
    if (bmi < 30) return { name:'Overweight', color:'#ffb347', tips:'Try cardio + calorie control for gradual weight loss.' };
    return { name:'Obese', color:'#ff6b6b', tips:'Consult a healthcare professional for guidance.' };
  }

  // update visual parts
  function updateUI(bmi, animated=true){
    // show number
    bmiNumber.textContent = bmi ? bmi.toFixed(1) : '—';

    if (!bmi) { 
      bmiCategory.textContent = '—';
      bmiTips.textContent = 'Adjust sliders and press Calculate.';
      // reset needle to minimum
      try { chart.series[0].points[0].update(10, true, { duration: 700, easing: 'easeOutCubic' }); } catch(e){}
      return;
    }

    // category
    const cat = categoryFor(bmi);
    bmiCategory.textContent = cat.name;
    bmiTips.textContent = cat.tips;

    // animate needle (animated update with easing)
    try {
      chart.series[0].points[0].update(
        Math.max(10, Math.min(40, Number(bmi))),
        true,
        { duration: 900, easing: 'easeOutElastic' }
      );
      // update series color (arc color change) by updating plotBands? we'll change the dial color visually by updating series options
      chart.series[0].update({ color: cat.color }, true);
    } catch(e){
      console.warn(e);
    }
  }

  // calculate BMI (simple metric formula)
  function calculateBMI(){
    const h = Number(heightEl.value)/100;
    const w = Number(weightEl.value);
    if (!h || !w) return null;
    const bmi = w / (h*h);
    return parseFloat(bmi.toFixed(1));
  }

  // live update on slider input
  function liveUpdate(){
    ageVal.textContent = ageEl.value;
    heightVal.textContent = heightEl.value;
    weightVal.textContent = weightEl.value;
    const bmi = calculateBMI();
    updateUI(bmi, true);
  }

  // wire inputs
  [ageEl, heightEl, weightEl].forEach(inp => {
    inp.addEventListener('input', liveUpdate);
    inp.addEventListener('change', liveUpdate);
  });

  // gender toggles
  function setGender(g){
    gender = g;
    maleBtn.classList.toggle('active', g === 'male');
    femaleBtn.classList.toggle('active', g === 'female');
    // optional: change accent glow depending on gender
    if (g === 'male'){
      document.documentElement.style.setProperty('--neon-cyan', '#47e0ff');
      document.documentElement.style.setProperty('--neon-mag', '#6c7bff');
    } else {
      document.documentElement.style.setProperty('--neon-cyan', '#ff8ac6');
      document.documentElement.style.setProperty('--neon-mag', '#ffcf4a');
    }
  }
  maleBtn.addEventListener('click', ()=>setGender('male'));
  femaleBtn.addEventListener('click', ()=>setGender('female'));

  // calc & reset


  resetBtn.addEventListener('click', ()=>{
    ageEl.value = 28; heightEl.value = 170; weightEl.value = 70;
    liveUpdate();
  });

  // initialize
  (function init(){
    // default values
    ageEl.value = 28; heightEl.value = 170; weightEl.value = 70;
    ageVal.textContent = ageEl.value;
    heightVal.textContent = heightEl.value;
    weightVal.textContent = weightEl.value;
    setGender('male');

    liveUpdate();
  })();