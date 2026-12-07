/* Charts for the Energy Planning Week long read. Frame ported from the electrify-planning example. */
(function () {
  var PALETTE = ['#0073a7', '#f3913a', '#fdc428', '#90d7c8', '#d35079', '#95c11f'];
  var INK = '#0f172a', MUTED = '#5a6b7b', LINE = '#e2e8f0', AXIS = '#cbd5e1';
  var FIGS = {"fig1": {"tooltip": {"trigger": "axis", "confine": true, "formatter": "WACC {b}% \u00b7 {c} USD/MWh"}, "grid": {"left": 6, "right": 16, "top": 26, "bottom": 34, "containLabel": true}, "xAxis": {"type": "value", "min": 4, "max": 16, "interval": 2, "name": "Weighted average cost of capital (%)", "nameLocation": "middle", "nameGap": 26, "nameTextStyle": {"color": "#5a6b7b", "fontSize": 11}, "axisLabel": {"color": "#5a6b7b", "fontSize": 11, "formatter": "{value}%"}, "splitLine": {"show": true, "lineStyle": {"color": "#e2e8f0"}}}, "yAxis": {"type": "value", "min": 30, "max": 80, "interval": 10, "axisLabel": {"color": "#5a6b7b", "fontSize": 11}, "splitLine": {"show": true, "lineStyle": {"color": "#e2e8f0"}}}, "series": [{"type": "line", "name": "Levelised cost", "showSymbol": false, "data": [[4.0, 36.8], [4.25, 37.5], [4.5, 38.1], [4.75, 38.8], [5.0, 39.5], [5.25, 40.2], [5.5, 41.0], [5.75, 41.7], [6.0, 42.4], [6.25, 43.2], [6.5, 43.9], [6.75, 44.7], [7.0, 45.4], [7.25, 46.2], [7.5, 46.9], [7.75, 47.7], [8.0, 48.5], [8.25, 49.3], [8.5, 50.1], [8.75, 50.9], [9.0, 51.7], [9.25, 52.5], [9.5, 53.3], [9.75, 54.2], [10.0, 55.0], [10.25, 55.8], [10.5, 56.7], [10.75, 57.5], [11.0, 58.4], [11.25, 59.2], [11.5, 60.1], [11.75, 60.9], [12.0, 61.8], [12.25, 62.7], [12.5, 63.6], [12.75, 64.4], [13.0, 65.3], [13.25, 66.2], [13.5, 67.1], [13.75, 68.0], [14.0, 68.9], [14.25, 69.8], [14.5, 70.7], [14.75, 71.6], [15.0, 72.5], [15.25, 73.5], [15.5, 74.4], [15.75, 75.3], [16.0, 76.2]], "lineStyle": {"width": 2, "color": "#0073a7"}, "itemStyle": {"color": "#0073a7"}, "markPoint": {"symbol": "circle", "symbolSize": 8, "itemStyle": {"color": "#f3913a", "borderColor": "#fff", "borderWidth": 1.5}, "label": {"show": true, "position": "top", "distance": 7, "fontSize": 10.5, "color": "#0f172a", "backgroundColor": "rgba(255,255,255,.88)", "padding": [2, 3]}, "data": [{"name": "India, Mexico 9.75", "coord": [9.75, 54.2], "label": {"position": "left", "offset": [-96, -12]}}, {"name": "Indonesia 10.0", "coord": [10.0, 55.0], "label": {"position": "top"}}, {"name": "South Africa 10.25", "coord": [10.25, 55.8], "label": {"position": "bottom", "offset": [0, 18]}}, {"name": "Brazil 13.0", "coord": [13.0, 65.3], "label": {"position": "right", "offset": [10, 0]}}]}, "markLine": {"silent": true, "symbol": "none", "label": {"show": false}, "lineStyle": {"color": "#f3913a", "type": "dashed", "width": 1, "opacity": 0.55}, "data": [{"yAxis": 42.4}]}}]}, "fig2": {"tooltip": {"trigger": "item", "confine": true, "formatter": "{b}: {c}%"}, "grid": {"left": 6, "right": 16, "top": 22, "bottom": 44, "containLabel": true}, "xAxis": {"type": "value", "max": 100, "axisLabel": {"formatter": "{value}%", "color": "#5a6b7b", "fontSize": 11}, "splitLine": {"show": true, "lineStyle": {"color": "#e2e8f0"}}}, "yAxis": {"type": "category", "data": ["All requests"], "axisLabel": {"fontSize": 11, "color": "#5a6b7b"}}, "legend": {"bottom": 0}, "series": [{"name": "Built", "type": "bar", "stack": "a", "barWidth": 44, "data": [13], "itemStyle": {"color": "#0073a7"}, "label": {"show": true, "color": "#fff", "fontSize": 11, "formatter": "13% built"}}, {"name": "Withdrawn", "type": "bar", "stack": "a", "barWidth": 44, "data": [75], "itemStyle": {"color": "#cbd5e1"}, "label": {"show": true, "color": "#0f172a", "fontSize": 11, "formatter": "75% withdrawn"}}, {"name": "Still waiting", "type": "bar", "stack": "a", "barWidth": 44, "data": [10], "itemStyle": {"color": "#f3913a"}, "label": {"show": true, "color": "#fff", "fontSize": 11, "formatter": "10%"}}]}, "fig3": {"tooltip": {"trigger": "item", "confine": true, "formatter": "{a}: {c}%"}, "legend": {"bottom": 0, "type": "scroll"}, "grid": {"left": 6, "right": 16, "top": 18, "bottom": 56, "containLabel": true}, "xAxis": {"type": "value", "min": -9, "max": 7, "interval": 2, "axisLabel": {"formatter": "{value}%", "color": "#5a6b7b", "fontSize": 11}, "splitLine": {"show": true, "lineStyle": {"color": "#e2e8f0"}}}, "yAxis": {"type": "category", "data": ["New South Wales", "Queensland", "South Australia", "Tasmania", "Victoria", "NEM"], "axisLabel": {"fontSize": 11, "color": "#5a6b7b"}}, "series": [{"name": "2020", "type": "scatter", "symbolSize": 8, "itemStyle": {"color": "#94a3b8", "borderColor": "#fff", "borderWidth": 1}, "data": [[-1.1, 0], [-2.4, 1], [-0.3, 2], [2.4, 3], [-1.7, 4], [-1.4, 5]], "markLine": {"silent": true, "symbol": "none", "label": {"show": false}, "lineStyle": {"color": "#e2e8f0", "width": 1}, "data": [{"xAxis": 0}]}}, {"name": "2021", "type": "scatter", "symbolSize": 8, "itemStyle": {"color": "#a8c6d8", "borderColor": "#fff", "borderWidth": 1}, "data": [[-3.9, 0], [-5.2, 1], [-0.8, 2], [-1.4, 3], [-8.4, 4], [-5.0, 5]], "markLine": {"silent": true, "symbol": "none", "label": {"show": false}, "lineStyle": {"color": "#e2e8f0", "width": 1}, "data": [{"xAxis": 0}]}}, {"name": "2021 update", "type": "scatter", "symbolSize": 8, "itemStyle": {"color": "#7fb2cd", "borderColor": "#fff", "borderWidth": 1}, "data": [[-0.7, 0], [-0.3, 1], [6.5, 2], [-0.3, 3], [-5.0, 4], [-1.1, 5]], "markLine": {"silent": true, "symbol": "none", "label": {"show": false}, "lineStyle": {"color": "#e2e8f0", "width": 1}, "data": [{"xAxis": 0}]}}, {"name": "2022", "type": "scatter", "symbolSize": 8, "itemStyle": {"color": "#4f96bb", "borderColor": "#fff", "borderWidth": 1}, "data": [[-1.7, 0], [3.4, 1], [2.7, 2], [6.3, 3], [2.3, 4], [1.4, 5]], "markLine": {"silent": true, "symbol": "none", "label": {"show": false}, "lineStyle": {"color": "#e2e8f0", "width": 1}, "data": [{"xAxis": 0}]}}, {"name": "2023", "type": "scatter", "symbolSize": 8, "itemStyle": {"color": "#0073a7", "borderColor": "#fff", "borderWidth": 1}, "data": [[-1.3, 0], [-6.1, 1], [2.0, 2], [3.7, 3], [-0.5, 4], [-2.0, 5]], "markLine": {"silent": true, "symbol": "none", "label": {"show": false}, "lineStyle": {"color": "#e2e8f0", "width": 1}, "data": [{"xAxis": 0}]}}, {"name": "2024", "type": "scatter", "symbolSize": 8, "itemStyle": {"color": "#f3913a", "borderColor": "#fff", "borderWidth": 1}, "data": [[-0.1, 0], [-2.8, 1], [1.5, 2], [4.2, 3], [-2.0, 4], [-1.0, 5]], "markLine": {"silent": true, "symbol": "none", "label": {"show": false}, "lineStyle": {"color": "#e2e8f0", "width": 1}, "data": [{"xAxis": 0}]}}]}, "fig4": {"tooltip": {"trigger": "axis", "confine": true, "formatter": "{b}% band: {c}% of half hours"}, "grid": {"left": 6, "right": 16, "top": 26, "bottom": 44, "containLabel": true}, "xAxis": {"type": "category", "data": ["<1", "1-2", "2-3", "3-5", "5-10", ">10"], "axisLabel": {"color": "#5a6b7b", "fontSize": 11}, "name": "Absolute error band (%)", "nameLocation": "middle", "nameGap": 26, "nameTextStyle": {"color": "#5a6b7b", "fontSize": 11}}, "yAxis": {"type": "value", "max": 40, "axisLabel": {"formatter": "{value}%", "color": "#5a6b7b", "fontSize": 11}, "splitLine": {"show": true, "lineStyle": {"color": "#e2e8f0"}}}, "series": [{"type": "bar", "barMaxWidth": 26, "data": [28.5, 23.9, 17.0, 18.7, 10.4, 1.5], "itemStyle": {"color": "#0073a7"}, "label": {"show": true, "position": "top", "formatter": "{c}%", "fontSize": 10, "color": "#5a6b7b"}}]}, "fig5": {"tooltip": {"trigger": "item", "confine": true}, "grid": {"left": 6, "right": 16, "top": 26, "bottom": 34, "containLabel": true}, "xAxis": {"type": "category", "data": ["Installed capacity", "Peak demand"], "axisLabel": {"fontSize": 11, "color": "#5a6b7b"}}, "yAxis": {"type": "value", "max": 100, "axisLabel": {"color": "#5a6b7b", "fontSize": 11}, "splitLine": {"show": true, "lineStyle": {"color": "#e2e8f0"}}}, "series": [{"type": "bar", "barMaxWidth": 46, "data": [86, 46], "itemStyle": {"color": "#0073a7"}, "label": {"show": true, "position": "top", "formatter": "{c} GW", "fontSize": 11, "color": "#0f172a"}}]}, "fig7": {"tooltip": {"trigger": "item", "confine": true, "formatter": "{b}<br/>GDP per capita {c} USD"}, "grid": {"left": 6, "right": 16, "top": 24, "bottom": 46, "containLabel": true}, "xAxis": {"type": "log", "min": 200, "max": 140000, "name": "GDP per capita, current USD (log)", "nameLocation": "middle", "nameGap": 28, "nameTextStyle": {"color": "#5a6b7b", "fontSize": 11}, "axisLabel": {"color": "#5a6b7b", "fontSize": 10, "formatter": "v => v > 0 ? '1e' + Math.round(Math.log10(v)) : '0'"}, "splitLine": {"show": false}}, "yAxis": {"type": "value", "min": 0, "max": 100, "axisLabel": {"color": "#5a6b7b", "fontSize": 11, "formatter": "{value}%"}, "splitLine": {"show": true, "lineStyle": {"color": "#e2e8f0"}}}, "series": [{"type": "scatter", "symbolSize": 6, "itemStyle": {"color": "#0073a7", "opacity": 0.55}, "data": [[250, 11.6, "BDI"], [414, 85.3, "AFG"], [496, 17.6, "CAF"], [514, 39.4, "MDG"], [597, 50.3, "SOM"], [622, 36, "MOZ"], [633, 15.6, "MWI"], [648, 20.1, "NER"], [660, 22.1, "COD"], [758, 35.5, "SLE"], [797, 66, "SDN"], [799, 32.5, "LBR"], [873, 21.7, "BFA"], [883, 66.9, "GMB"], [921, 57.3, "LSO"], [950, 12, "TCD"], [964, 40.5, "GNB"], [1002, 51.5, "UGA"], [1042, 54.5, "MLI"], [1056, 55.4, "ETH"], [1061, 63.9, "RWA"], [1158, 50.5, "HPC"], [1178, 100, "TJK"], [1182, 59.2, "TGO"], [1224, 48.3, "TZA"], [1233, 76.8, "MMR"], [1258, 58.4, "LDC"], [1330, 61.9, "IDX"], [1331, 51.1, "ZMB"], [1360, 95.6, "PAK"], [1382, 94, "NPL"], [1394, 57, "BEN"], [1502, 100, "TLS"], [1537, 67.5, "IDA"], [1555, 51.1, "GIN"], [1559, 52.5, "PRE"], [1571, 50.7, "AFE"], [1681, 53.2, "SSA"], [1682, 53.3, "TSS"], [1682, 51.3, "HTI"], [1682, 53.3, "SSF"], [1698, 74.2, "SEN"], [1720, 72, "CMR"], [1724, 89.8, "COM"], [1846, 57.1, "AFW"], [1883, 81.3, "SLB"], [1923, 77.9, "IDB"], [1937, 62.8, "FCV"], [1943, 76.2, "KEN"], [2067, 96.5, "LAO"], [2128, 50.3, "MRT"], [2138, 100, "KGZ"], [2139, 61.2, "NGA"], [2195, 62, "ZWE"], [2201, 95.9, "KIR"], [2384, 89.5, "GHA"], [2430, 95, "KHM"], [2434, 99.5, "IND"], [2450, 99.4, "SAS"], [2450, 99.4, "TSA"], [2478, 51.3, "COG"], [2551, 99.5, "BGD"], [2592, 72.4, "CIV"], [2609, 88.3, "NIC"], [2867, 96.1, "TMN"], [2872, 96.1, "MNA"], [2886, 51.1, "AGO"], [2966, 20.5, "PNG"], [2991, 81.3, "STP"], [3016, 100, "UZB"], [3227, 95.6, "HND"], [3381, 65.2, "DJI"], [3457, 100, "EGY"], [3478, 100, "LBN"], [3607, 100, "PSE"], [3617, 100, "VEN"], [3708, 61.6, "VUT"], [3756, 86.4, "SWZ"], [3804, 98, "PHL"], [3814, 100, "MAR"], [3815, 100, "LKA"], [3831, 100, "BTN"], [3933, 86.9, "FSM"], [3951, 100, "TUN"], [4200, 88.9, "PSS"], [4212, 95.7, "EAR"], [4226, 56.7, "NAM"], [4275, 99.8, "BOL"], [4323, 99.8, "VNM"], [4795, 98.6, "CPV"], [4823, 100, "WSM"], [4876, 99.4, "IDN"], [4906, 100, "JOR"], [5049, 100, "IRN"], [5140, 100, "UKR"], [5144, 100, "TUV"], [5298, 100, "TKM"], [5320, 98.3, "SLV"], [5370, 100, "DZA"], [5522, 99.6, "SUR"], [5652, 100, "TON"], [5734, 89.9, "LMY"], [5754, 100, "GTM"], [5839, 100, "MNG"], [5926, 99.3, "FJI"], [5965, 100, "IRQ"], [6027, 73.2, "LBY"], [6034, 87.7, "ZAF"], [6126, 90.3, "IBT"], [6145, 96.4, "MEA"], [6303, 99.8, "PRY"], [6343, 95.1, "MIC"], [6718, 98.7, "ECU"], [6788, 66.9, "GNQ"], [6799, 100, "MHL"], [6800, 100, "MDA"], [7012, 98.7, "COL"], [7133, 100, "AZE"], [7211, 100, "THA"], [7425, 99.6, "BLZ"], [7504, 91.6, "ARB"], [7542, 97.7, "JAM"], [7803, 94.1, "GAB"], [7827, 76, "BWA"], [7892, 99.1, "IBD"], [7897, 100, "BLR"], [7919, 96.2, "PER"], [8159, 100, "ARM"], [8284, 100, "GEO"], [8609, 100, "ECA"], [8663, 100, "BIH"], [8674, 100, "MKD"], [9741, 100, "ALB"], [9891, 98.3, "LAC"], [9913, 100, "DMA"], [10126, 98.2, "EAP"], [10240, 98.7, "TEA"], [10260, 98.4, "TLA"], [10378, 99.8, "BRA"], [10508, 98.4, "LCN"], [10582, 100, "VCT"], [10630, 99.6, "DOM"], [11270, 100, "MUS"], [11386, 100, "MYS"], [11414, 94.4, "GRD"], [12071, 100, "TEC"], [12258, 100, "MNE"], [12282, 100, "SRB"], [12427, 99.5, "LTE"], [12588, 100, "MDV"], [12879, 100, "KAZ"], [12951, 100, "CHN"], [13252, 98.4, "EAS"], [13314, 91.6, "WLD"], [13375, 100, "TUR"], [13603, 100, "NRU"], [13617, 100, "LCA"], [13831, 99.7, "MEX"], [13987, 100, "RUS"], [14262, 100, "ARG"], [14361, 94.8, "SST"], [15347, 94.5, "OSS"], [15578, 100, "PLW"], [15854, 100, "BGR"], [17082, 100, "CHL"], [17141, 100, "CRI"], [17610, 99.2, "CSS"], [18131, 100, "SYC"], [18244, 100, "ROU"], [18308, 98.7, "TTO"], [18797, 97, "PAN"], [20474, 98.9, "GUY"], [21028, 100, "OMN"], [21218, 100, "CUW"], [21832, 100, "PYF"], [22012, 100, "ATG"], [22145, 100, "POL"], [22183, 100, "HRV"], [22209, 100, "HUN"], [22577, 100, "KNA"], [22694, 100, "CEB"], [22710, 100, "LVA"], [23344, 100, "GRC"], [23379, 100, "URY"], [24615, 100, "SVK"], [25584, 100, "BRB"], [27635, 100, "PRT"], [27983, 100, "LTU"], [29290, 100, "BHR"], [30016, 100, "ECS"], [30264, 100, "EST"], [31762, 100, "CZE"], [32660, 100, "SVN"], [32891, 100, "BRN"], [33493, 100, "ESP"], [33702, 100, "NCL"], [34092, 100, "KWT"], [34898, 100, "ABW"], [35215, 100, "JPN"], [35470, 100, "TCA"], [35674, 100, "KOR"], [36157, 100, "SAU"], [36624, 100, "CYP"], [36981, 100, "PRI"], [38232, 100, "BHS"], [39280, 100, "ITA"], [39452, 100, "SXM"], [40933, 100, "MLT"], [41567, 100, "EUU"], [44700, 100, "FRA"], [44798, 100, "EMU"], [46812, 100, "AND"], [47136, 99.9, "OED"], [49302, 100, "NZL"], [49851, 100, "ARE"], [49920, 100, "GBR"], [50525, 100, "HKG"], [52126, 100, "ISR"], [52865, 100, "FIN"], [54507, 100, "PST"], [54777, 100, "DEU"], [54848, 100, "CAN"], [54950, 100, "SWE"], [55245, 100, "BEL"], [56580, 100, "AUT"], [58499, 100, "GRL"], [59871, 100, "SMR"], [63516, 100, "NLD"], [65058, 100, "AUS"], [67216, 100, "MAC"], [68044, 100, "DNK"], [72487, 100, "FRO"], [74586, 100, "CHI"], [79648, 100, "NAC"], [80196, 100, "QAT"], [82201, 100, "ISL"], [82587, 100, "USA"], [86383, 100, "SGP"], [90015, 100, "IMN"], [90984, 100, "NOR"], [100065, 100, "CYM"], [104450, 100, "CHE"], [106819, 100, "IRL"], [132962, 100, "BMU"], [133231, 100, "LUX"], [206781, 100, "LIE"], [256800, 100, "MCO"]]}]}};

  FIGS.fig8 = {
    legend: { top: 0, left: 0, itemGap: 16,
      data: ["Data centres", "All other customers"] },
    grid: { left: 6, right: 34, top: 40, bottom: 30, containLabel: true },
    tooltip: { trigger: "axis", confine: true,
      formatter: "{b}<br/>{a}: {c} GWh" },
    xAxis: { type: "category", boundaryGap: false, data: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
      axisLabel: { color: "#5a6b7b", fontSize: 11 } },
    yAxis: { type: "value", min: 0, max: 30000, interval: 5000, name: "GWh", nameTextStyle: { color: "#5a6b7b", fontSize: 11, padding: [0, 0, 0, 6] },
      axisLabel: { color: "#5a6b7b", fontSize: 11, formatter: "v => v.toLocaleString()" },
      splitLine: { show: true, lineStyle: { color: "#e2e8f0" } } },
    series: [
      { name: "Data centres", type: "line", data: [1240, 1482, 1762, 2182, 2490, 3030, 4012, 5273, 6339, 6973, 7663], symbol: "circle", symbolSize: 5,
        lineStyle: { width: 2.4, color: "#0073a7" }, itemStyle: { color: "#0073a7" },
        areaStyle: { color: "rgba(0,115,167,.10)" },
        markPoint: { symbol: "circle", symbolSize: 7, itemStyle: { color: "#f3913a", borderColor: "#fff", borderWidth: 1.5 },
          label: { show: true, position: "left", offset: [-6, -10], distance: 8, fontSize: 10.5, color: "#0f172a", backgroundColor: "rgba(255,255,255,.92)", padding: [2, 4] },
          data: [{ coord: ["2025", 7663], value: "23% in 2025" }, { coord: ["2015", 1240], value: "5% in 2015", label: { position: "right", offset: [6, -2] } }] } },
      { name: "All other customers", type: "line", data: [23360, 23874, 23963, 24548, 24015, 24025, 24493, 24551, 24242, 24930, 25324], symbol: "none",
        lineStyle: { width: 2.2, color: "#64748b" }, itemStyle: { color: "#64748b" } }
    ]
  };

  function chrome(axis, valueAxis) {
    var a = Object.assign({}, axis);
    a.axisTick = { show: false };
    a.axisLine = { show: false };
    if (a.axisLabel) a.axisLabel.fontFamily = 'Figtree';
    if (a.nameTextStyle) a.nameTextStyle.fontFamily = 'Figtree';
    if (valueAxis) {
      a.splitLine = a.splitLine && a.splitLine.show === false
        ? a.splitLine
        : { show: true, lineStyle: { color: LINE, opacity: .55 } };
    } else {
      a.splitLine = { show: false };
    }
    return a;
  }

  function draw(id) {
    var el = document.getElementById(id);
    if (!el || !window.echarts || !FIGS[id]) return;
    var opt = Object.assign({}, FIGS[id]);
    opt.color = PALETTE;
    opt.textStyle = { fontFamily: 'Figtree, Helvetica Neue, Arial, sans-serif', color: INK };
    opt.animation = true;
    opt.animationDuration = 900;
    opt.tooltip = Object.assign({ backgroundColor: '#fff', borderColor: LINE, borderWidth: 1,
      padding: [9, 11], textStyle: { color: INK, fontSize: 12.5, fontFamily: 'Figtree' },
      extraCssText: 'box-shadow:0 8px 24px -12px rgba(15,23,42,.3);border-radius:8px;' }, opt.tooltip || {});
    opt.grid = Object.assign({ containLabel: true }, opt.grid || {});
    function reviveFormatter(ax) {
      if (ax && ax.axisLabel && typeof ax.axisLabel.formatter === 'string' && ax.axisLabel.formatter.indexOf('=>') > -1) {
        try { ax.axisLabel.formatter = eval('(' + ax.axisLabel.formatter + ')'); } catch (e) {}
      }
    }
    if (opt.xAxis) { reviveFormatter(opt.xAxis); opt.xAxis = chrome(opt.xAxis, false); }
    if (opt.yAxis) { reviveFormatter(opt.yAxis); opt.yAxis = chrome(opt.yAxis, true); }
    if (opt.legend) {
      var lg = Object.assign({ icon: 'roundRect', itemWidth: 9, itemHeight: 9, itemGap: 14,
        textStyle: { color: '#475569', fontSize: 11, fontFamily: 'Figtree' },
        borderWidth: 0, backgroundColor: 'transparent', padding: [2, 4] }, opt.legend);
      if (window.innerWidth < 760) { delete lg.top; lg.bottom = 0; lg.left = 0; lg.right = 0; }
      opt.legend = lg;
      opt.grid.bottom = Math.max(opt.grid.bottom || 0, 58);
    }
    if (window.innerWidth < 760) {
      if (id === 'fig2') {
        opt.yAxis.axisLabel = { show: false };
        opt.xAxis.axisLabel = Object.assign({}, opt.xAxis.axisLabel, {
          formatter: function (v) { return v === 0 ? '' : v + '%'; }, fontSize: 10 });
      }
      if (id === 'fig3') {
        opt.series = opt.series.filter(function (s) { return s.name === '2020' || s.name === '2024'; });
        opt.legend.textStyle = Object.assign({}, opt.legend.textStyle, { fontSize: 10 });
        opt.legend.itemGap = 12;
        if (window.innerWidth < 420) opt.xAxis.axisLabel = Object.assign({}, opt.xAxis.axisLabel, { hideOverlap: true, fontSize: 9.5 });
      }
      if (id === 'fig1') {
        opt.series[0].markPoint.data[0].label = { position: 'top', offset: [0, -8], fontSize: 9.5 };
        opt.series[0].markPoint.data[2].label = { position: 'bottom', offset: [0, 34], fontSize: 9.5 };
      }
    }
    var ch = el.__chart || echarts.init(el, null, { renderer: 'svg' });
    ch.resize();
    ch.setOption(opt, true);
    el.__chart = ch;
  }

  function redrawAll() { Object.keys(FIGS).forEach(function (id) { draw(id); }); }

  function boot() {
    redrawAll();
    window.__figsReady = true;
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(redrawAll, 180); });
  }
  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();
