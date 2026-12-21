// CUET Pro Accountancy - interactive calculators (extracted unchanged from the source portal).
// Each lab: {title, hint, inputs:[slider|option], run(P) -> {outs, work, chart}}.
// Keys are '<chapterId>-<topicIndex>'. Text uses **bold** markup; render it with a safe formatter (escape first, then **x** -> <b>x</b>).
export function inxNum(v){ return isFinite(v) ? Number(Math.round(v*100)/100).toLocaleString('en-IN') : '—'; }

export const ACC_LABS = (function(){
  function n(v){ return inxNum(v); }
  function r(v){ return (v < 0 ? '−₹' : '₹') + inxNum(Math.abs(v)); }
  function sl(k, label, min, max, step, val, unit){ return {k:k, label:label, min:min, max:max, step:step, val:val, unit:unit}; }
  function op(k, label, opts, val){ return {k:k, label:label, opts:opts, val:val}; }
  function pie(title, d, c0, c1, unit){ return {type:'donut', title:title, d:d, center:[c0 || '', c1 || ''], unit:unit}; }
  function bar(title, d, unit){ return {type:'bar', title:title, d:d, unit:unit}; }
  function gcd(a, b){ a = Math.round(Math.abs(a)); b = Math.round(Math.abs(b)); while(b){ var t = a % b; a = b; b = t; } return a || 1; }
  function ratio(list){ var x = list.map(function(v){ return Math.round(v*6000); }), g = x.reduce(gcd); return x.map(function(v){ return v/g; }).join(' : '); }
  var RATIO2 = [['1 : 1', 0.5], ['3 : 2', 0.6], ['2 : 1', 2/3], ['3 : 1', 0.75], ['5 : 3', 0.625]];
  var L = {};

  /* ---- Unit I: partnership fundamentals ---- */
  L['b1c1-1'] = [{ title:'Capital account builder: fixed or fluctuating', hint:'Change the items and switch the method to see **where** each one lands.',
    inputs:[op('m','Method',[['Fluctuating',0],['Fixed',1]],0), sl('oc','Opening capital',0,1000000,5000,100000,'₹'), sl('add','Additional capital',0,500000,5000,20000,'₹'),
      sl('ioc','Interest on capital',0,100000,500,6000,'₹'), sl('sal','Salary / commission',0,200000,1000,0,'₹'), sl('p','Share of profit',0,500000,1000,30000,'₹'),
      sl('d','Drawings',0,500000,1000,15000,'₹'), sl('iod','Interest on drawings',0,50000,50,450,'₹')],
    run:function(P){
      var cap = P.oc + P.add, adj = P.ioc + P.sal + P.p - P.d - P.iod;
      if(P.m) return { outs:[['Capital A/c balance', cap], ['Current A/c balance', Math.abs(adj)], ['Current A/c side', adj >= 0 ? 'Credit' : 'Debit']],
        work:['Capital A/c = opening + additional = ' + r(P.oc) + ' + ' + r(P.add) + ' = **' + r(cap) + '**', 'Current A/c = ' + n(P.ioc) + ' + ' + n(P.sal) + ' + ' + n(P.p) + ' − ' + n(P.d) + ' − ' + n(P.iod) + ' = **' + r(adj) + '**', adj < 0 ? 'A **debit** current account balance goes to the assets side of the balance sheet.' : 'A **credit** current account balance goes to the liabilities side.'],
        chart:bar('What moves through the current account', [['Interest on capital', P.ioc], ['Salary', P.sal], ['Profit', P.p], ['Drawings', -P.d], ['Interest on drawings', -P.iod]]) };
      var cl = cap + adj;
      return { outs:[['Closing capital', cl], ['Balance side', cl >= 0 ? 'Credit' : 'Debit']],
        work:['Closing capital = ' + n(P.oc) + ' + ' + n(P.add) + ' + ' + n(P.ioc) + ' + ' + n(P.sal) + ' + ' + n(P.p) + ' − ' + n(P.d) + ' − ' + n(P.iod) + ' = **' + r(cl) + '**'],
        chart:bar('Build-up of closing capital', [['Opening', P.oc], ['Additional', P.add], ['Interest on capital', P.ioc], ['Salary', P.sal], ['Profit', P.p], ['Drawings', -P.d], ['Interest on drawings', -P.iod]]) };
    } }];

  L['b1c1-2'] = [
    { title:'Profit and Loss Appropriation: who gets what?', hint:'Partners A and B. Change profit, capital, salary and ratio.',
      inputs:[sl('np','Net profit',0,1000000,5000,100000,'₹'), sl('a','A’s capital',0,1000000,10000,200000,'₹'), sl('b','B’s capital',0,1000000,10000,100000,'₹'),
        sl('i','Interest on capital rate',0,20,0.5,10,'% p.a.'), sl('s','A’s salary (for the year)',0,200000,1000,0,'₹'), sl('da','Interest on drawings: A',0,20000,100,0,'₹'), sl('db','Interest on drawings: B',0,20000,100,0,'₹'), op('k','Profit-sharing ratio A : B',RATIO2,0.6)],
      run:function(P){
        var ia = P.a*P.i/100, ib = P.b*P.i/100, pool = P.np + P.da + P.db, need = ia + ib + P.s, f = need > pool && need > 0 ? pool/need : 1;
        ia *= f; ib *= f; var s = P.s*f, rest = pool - ia - ib - s, sa = rest*P.k, sb = rest - sa;
        return { outs:[['A gets in all', ia + s + sa - P.da], ['B gets in all', ib + sb - P.db], ['Divisible profit', rest]],
          work:['Credit side: net profit ' + r(P.np) + ' + interest on drawings ' + r(P.da + P.db) + ' = **' + r(pool) + '**',
            'Debit side: interest on capital A ' + r(ia) + ', B ' + r(ib) + (s ? ', salary to A ' + r(s) : ''),
            f < 1 ? 'Profit is **not enough**, so the appropriations are shared out in the ratio of the amounts due.' : 'Divisible profit = ' + n(pool) + ' − ' + n(ia + ib + s) + ' = **' + r(rest) + '** → A ' + r(sa) + ', B ' + r(sb)],
          chart:pie('Where the profit goes', [['Interest on capital: A', Math.round(ia)], ['Interest on capital: B', Math.round(ib)], ['Salary: A', Math.round(s)], ['Share of profit: A', Math.round(sa)], ['Share of profit: B', Math.round(sb)]], r(pool), 'appropriated') };
      } },
    { title:'Interest on drawings: pick the timing', hint:'Equal amounts withdrawn through the year. The **average period** does the work.',
      inputs:[sl('x','Amount each time',500,100000,500,2000,'₹'), sl('i','Rate of interest',1,24,0.5,12,'% p.a.'),
        op('f','How often and when',[['Monthly: beginning','mb'],['Monthly: middle','mm'],['Monthly: end','me'],['Quarterly: beginning','qb'],['Quarterly: middle','qm'],['Quarterly: end','qe']],'mb')],
      run:function(P){
        var M = {mb:[12,6.5], mm:[12,6], me:[12,5.5], qb:[4,7.5], qm:[4,6], qe:[4,4.5]}[P.f], tot = P.x*M[0], it = tot*P.i/100*M[1]/12;
        return { outs:[['Total drawings', tot], ['Average period', M[1] + ' months'], ['Interest on drawings', it]],
          work:['Total drawings = ' + n(P.x) + ' × ' + M[0] + ' = **' + r(tot) + '**', 'Interest = ' + n(tot) + ' × ' + n(P.i) + '% × ' + M[1] + '/12 = **' + r(it) + '**'],
          chart:bar('Same drawings, different timing', [['Beginning of month (6.5)', P.x*12*P.i/100*6.5/12], ['Middle of month (6)', P.x*12*P.i/100*6/12], ['End of month (5.5)', P.x*12*P.i/100*5.5/12]]) };
      } }];

  L['b1c1-3'] = [{ title:'Guarantee of profit: who bears the shortfall?', hint:'C is guaranteed a minimum by the firm. A and B bear any deficiency in their own ratio.',
    inputs:[sl('p','Profit of the firm',0,1000000,5000,120000,'₹'), sl('g','Amount guaranteed to C',0,500000,5000,50000,'₹'), op('k','Ratio A : B : C',[['1 : 1 : 1','111'],['3 : 2 : 1','321'],['2 : 2 : 1','221'],['5 : 3 : 2','532']],'111')],
    run:function(P){
      var k = P.k.split('').map(Number), t = k[0]+k[1]+k[2], a = P.p*k[0]/t, b = P.p*k[1]/t, c = P.p*k[2]/t, d = Math.max(0, P.g - c), da = d*k[0]/(k[0]+k[1]), db = d - da;
      return { outs:[['A finally gets', a - da], ['B finally gets', b - db], ['C finally gets', c + d], ['Deficiency', d]],
        work:['Normal shares: A ' + r(a) + ', B ' + r(b) + ', C ' + r(c), d ? 'Deficiency = ' + n(P.g) + ' − ' + n(c) + ' = **' + r(d) + '**, borne by A ' + r(da) + ' and B ' + r(db) : 'C’s share is already at or above the guarantee, so there is **no adjustment**.'],
        chart:pie('Final division of profit', [['A', Math.round(Math.max(0, a - da))], ['B', Math.round(Math.max(0, b - db))], ['C', Math.round(c + d)]], r(P.p), 'total profit') };
    } }];

  /* ---- Unit II: goodwill ---- */
  L['b1c2-1'] = [{ title:'Average profit method: simple or weighted', hint:'Enter five years of profit. Use a minus sign for a loss.',
    inputs:[op('w','Average used',[['Simple',0],['Weighted 1 to 5',1]],0), sl('a','Year 1 profit',-500000,1000000,5000,40000,'₹'), sl('b','Year 2 profit',-500000,1000000,5000,50000,'₹'), sl('c','Year 3 profit',-500000,1000000,5000,60000,'₹'),
      sl('d','Year 4 profit',-500000,1000000,5000,70000,'₹'), sl('e','Year 5 profit',-500000,1000000,5000,80000,'₹'), sl('y','Years’ purchase',1,6,0.5,3)],
    run:function(P){
      var v = [P.a,P.b,P.c,P.d,P.e], avg = P.w ? v.reduce(function(s,x,i){ return s + x*(i+1); }, 0)/15 : v.reduce(function(s,x){ return s + x; }, 0)/5;
      return { outs:[[P.w ? 'Weighted average profit' : 'Average profit', avg], ['Goodwill', avg*P.y]],
        work:[P.w ? 'Weighted total = ' + v.map(function(x,i){ return n(x) + '×' + (i+1); }).join(' + ') + ' , divided by 15 = **' + r(avg) + '**' : 'Average = (' + v.map(n).join(' + ') + ') ÷ 5 = **' + r(avg) + '**', 'Goodwill = ' + n(avg) + ' × ' + n(P.y) + ' = **' + r(avg*P.y) + '**'],
        chart:bar('Profit year by year', [['Year 1', P.a], ['Year 2', P.b], ['Year 3', P.c], ['Year 4', P.d], ['Year 5', P.e]]) };
    } }];

  L['b1c2-2'] = [{ title:'Super profit method', hint:'Goodwill is paid only for what the firm earns **above** the normal return.',
    inputs:[sl('p','Average actual profit',0,2000000,5000,180000,'₹'), sl('c','Capital employed',0,10000000,50000,1000000,'₹'), sl('n','Normal rate of return',1,30,0.5,12,'%'), sl('y','Years’ purchase',1,6,0.5,3)],
    run:function(P){
      var np = P.c*P.n/100, sp = P.p - np;
      return { outs:[['Normal profit', np], ['Super profit', sp], ['Goodwill', Math.max(0, sp)*P.y]],
        work:['Normal profit = ' + n(P.c) + ' × ' + n(P.n) + '% = **' + r(np) + '**', 'Super profit = ' + n(P.p) + ' − ' + n(np) + ' = **' + r(sp) + '**', sp > 0 ? 'Goodwill = ' + n(sp) + ' × ' + n(P.y) + ' = **' + r(sp*P.y) + '**' : 'No super profit, so **no goodwill** under this method.'],
        chart:pie('Actual profit split', [['Normal profit', Math.round(Math.min(np, P.p))], ['Super profit', Math.round(Math.max(0, sp))]], r(P.p), 'average profit') };
    } }];

  L['b1c2-3'] = [{ title:'Capitalisation methods: two routes, one answer', hint:'Compare the capitalisation of **average** profit with the capitalisation of **super** profit.',
    inputs:[sl('p','Average profit',0,2000000,5000,100000,'₹'), sl('n','Normal rate of return',1,30,0.5,10,'%'), sl('a','Total assets',0,20000000,50000,1000000,'₹'), sl('l','Outside liabilities',0,10000000,50000,180000,'₹')],
    run:function(P){
      var ce = P.a - P.l, cv = P.p*100/P.n, g1 = cv - ce, sp = P.p - ce*P.n/100, g2 = sp*100/P.n;
      return { outs:[['Capital employed', ce], ['Capitalised value', cv], ['Goodwill (average profit)', g1], ['Goodwill (super profit)', g2]],
        work:['Capital employed = ' + n(P.a) + ' − ' + n(P.l) + ' = **' + r(ce) + '**', 'Capitalised value = ' + n(P.p) + ' × 100 / ' + n(P.n) + ' = **' + r(cv) + '**, goodwill = value − capital employed = **' + r(g1) + '**', 'Super profit ' + r(sp) + ' × 100 / ' + n(P.n) + ' = **' + r(g2) + '**: the same figure.'],
        chart:bar('Value of the business against what is in it', [['Capitalised value', cv], ['Capital employed', ce], ['Goodwill', g1]]) };
    } }];

  /* ---- Unit III: change in ratio ---- */
  L['b1c3-0'] = [{ title:'Sacrificing and gaining ratio finder', hint:'A and B change their ratio. See who **gains**, who **sacrifices** and the goodwill entry amount.',
    inputs:[sl('oa','Old share of A (parts)',1,9,1,3), sl('ob','Old share of B (parts)',1,9,1,2), sl('na','New share of A (parts)',1,9,1,1), sl('nb','New share of B (parts)',1,9,1,1), sl('g','Value of firm’s goodwill',0,2000000,10000,100000,'₹')],
    run:function(P){
      var oa = P.oa/(P.oa+P.ob), na = P.na/(P.na+P.nb), d = oa - na, amt = Math.abs(d)*P.g;
      var who = Math.abs(d) < 1e-9 ? 'No change' : d > 0 ? 'A sacrifices, B gains' : 'B sacrifices, A gains';
      return { outs:[['Change in A’s share', d > 0 ? '− ' + ratioFr(d) : '+ ' + ratioFr(-d)], ['Result', who], ['Goodwill to adjust', amt]],
        work:['A: old ' + P.oa + '/' + (P.oa+P.ob) + ' − new ' + P.na + '/' + (P.na+P.nb) + ' = ' + (d >= 0 ? 'sacrifice ' : 'gain ') + ratioFr(Math.abs(d)), Math.abs(d) < 1e-9 ? 'The ratio has not changed.' : (d > 0 ? '**B’s Capital A/c Dr. To A’s Capital A/c** ' : '**A’s Capital A/c Dr. To B’s Capital A/c** ') + r(amt)],
        chart:bar('Old share against new share (%)', [['A before', oa*100], ['A after', na*100], ['B before', (1-oa)*100], ['B after', (1-na)*100]], '%') };
    } }];
  function ratioFr(x){ if(!x) return '0'; for(var d = 1; d <= 360; d++){ var t = x*d; if(Math.abs(t - Math.round(t)) < 1e-6) return Math.round(t) + '/' + d; } return n(x); }

  L['b1c3-1'] = [{ title:'Revaluation Account: profit or loss?', hint:'Gains are credited, losses are debited. The balance goes to partners in the **old** ratio.',
    inputs:[sl('ia','Increase in value of assets',0,1000000,1000,40000,'₹'), sl('dl','Decrease in liabilities',0,500000,1000,5000,'₹'), sl('da','Decrease in value of assets',0,1000000,1000,15000,'₹'), sl('il','Increase in liabilities',0,500000,1000,6000,'₹'), op('k','Old ratio A : B',RATIO2,0.6)],
    run:function(P){
      var cr = P.ia + P.dl, dr = P.da + P.il, x = cr - dr;
      return { outs:[[x >= 0 ? 'Revaluation profit' : 'Revaluation loss', Math.abs(x)], ['A’s share', Math.abs(x)*P.k], ['B’s share', Math.abs(x)*(1-P.k)]],
        work:['Credit side (gains) = ' + n(P.ia) + ' + ' + n(P.dl) + ' = **' + r(cr) + '**', 'Debit side (losses) = ' + n(P.da) + ' + ' + n(P.il) + ' = **' + r(dr) + '**', x >= 0 ? 'Revaluation A/c Dr. To partners’ capital A/cs with the profit.' : 'Partners’ capital A/cs Dr. To Revaluation A/c with the loss.'],
        chart:pie('Gains against losses', [['Gains', cr], ['Losses', dr]], r(Math.abs(x)), x >= 0 ? 'profit' : 'loss') };
    } }];

  /* ---- Unit IV: admission ---- */
  L['b1c4-0'] = [{ title:'New ratio on admission', hint:'C joins A and B. Choose C’s share and how much of it comes from A.',
    inputs:[op('k','Old ratio A : B',RATIO2,0.6), sl('c','C’s share',5,60,1,20,'%'), op('m','C acquires it',[['In old ratio','old'],['Equally','eq'],['All from A','a'],['All from B','b']],'old')],
    run:function(P){
      var c = P.c/100, fa = P.m === 'old' ? P.k : P.m === 'eq' ? 0.5 : P.m === 'a' ? 1 : 0, sa = c*fa, sb = c - sa, a = P.k - sa, b = 1 - P.k - sb;
      if(a < 0 || b < 0) return { outs:[['Result','Not possible']], work:['One partner cannot give up more than he holds. Lower C’s share or change the source.'] };
      return { outs:[['New ratio A : B : C', ratio([a,b,c])], ['Sacrificing ratio A : B', ratio([sa,sb])]],
        work:['A’s new share = ' + n(P.k*100) + '% − ' + n(sa*100) + '% = **' + n(a*100) + '%**', 'B’s new share = ' + n((1-P.k)*100) + '% − ' + n(sb*100) + '% = **' + n(b*100) + '%**', 'C’s share = **' + n(P.c) + '%**'],
        chart:pie('New profit shares', [['A', Math.round(a*1000)/10], ['B', Math.round(b*1000)/10], ['C', Math.round(c*1000)/10]], ratio([a,b,c]), 'new ratio', '%') };
    } }];

  L['b1c4-1'] = [{ title:'Premium for goodwill and hidden goodwill', hint:'Switch between the two situations CUET asks about.',
    inputs:[op('m','Situation',[['Premium from goodwill value','p'],['Hidden goodwill','h']],'p'), sl('g','Goodwill of the firm (premium case)',0,3000000,10000,120000,'₹'), sl('s','New partner’s share',5,50,1,25,'%'),
      sl('cap','New partner’s capital (hidden case)',0,3000000,10000,200000,'₹'), sl('old','Old partners’ adjusted capitals (hidden case)',0,5000000,10000,480000,'₹'), op('k','Sacrificing ratio A : B',RATIO2,0.6)],
    run:function(P){
      var s = P.s/100, g = P.g, work = [];
      if(P.m === 'h'){ var implied = P.cap/s, have = P.old + P.cap; g = Math.max(0, implied - have);
        work = ['Implied capital of the firm = ' + n(P.cap) + ' ÷ ' + n(P.s) + '% = **' + r(implied) + '**', 'Actual capital = ' + n(P.old) + ' + ' + n(P.cap) + ' = **' + r(have) + '**', 'Hidden goodwill = ' + n(implied) + ' − ' + n(have) + ' = **' + r(g) + '**']; }
      else work = ['Premium = firm’s goodwill × new partner’s share = ' + n(g) + ' × ' + n(P.s) + '%'];
      var prem = g*s; work.push('Premium for goodwill = **' + r(prem) + '**, credited to A ' + r(prem*P.k) + ' and B ' + r(prem*(1-P.k)));
      return { outs:[['Goodwill of the firm', g], ['Premium to bring', prem], ['A receives', prem*P.k], ['B receives', prem*(1-P.k)]], work:work,
        chart:pie('Premium shared in the sacrificing ratio', [['A', Math.round(prem*P.k)], ['B', Math.round(prem*(1-P.k))]], r(prem), 'premium') };
    } }];

  L['b1c4-3'] = [{ title:'Adjust capitals to the new ratio', hint:'The new partner’s capital fixes the total capital of the firm.',
    inputs:[sl('c','C’s capital',10000,3000000,10000,100000,'₹'), sl('s','C’s share',5,50,1,20,'%'), op('k','Ratio between A and B',RATIO2,0.6), sl('a','A’s adjusted capital now',0,3000000,10000,260000,'₹'), sl('b','B’s adjusted capital now',0,3000000,10000,150000,'₹')],
    run:function(P){
      var tot = P.c/(P.s/100), rest = tot - P.c, na = rest*P.k, nb = rest - na;
      function move(have, need){ var d = need - have; return Math.abs(d) < 0.5 ? 'no change' : d > 0 ? 'brings in ' + r(d) : 'withdraws ' + r(-d); }
      return { outs:[['Total capital of firm', tot], ['A should have', na], ['B should have', nb]],
        work:['Total capital = ' + n(P.c) + ' ÷ ' + n(P.s) + '% = **' + r(tot) + '**', 'Left for A and B = ' + n(tot) + ' − ' + n(P.c) + ' = **' + r(rest) + '**', 'A ' + move(P.a, na) + '; B ' + move(P.b, nb)],
        chart:pie('Capitals in the new firm', [['A', Math.round(na)], ['B', Math.round(nb)], ['C', P.c]], r(tot), 'total') };
    } }];

  /* ---- Unit V: retirement and death ---- */
  L['b1c5-0'] = [{ title:'Gaining ratio on retirement', hint:'C retires from A : B : C. Set the new ratio of A and B.',
    inputs:[sl('a','Old share of A (parts)',1,9,1,3), sl('b','Old share of B (parts)',1,9,1,2), sl('c','Old share of C (parts)',1,9,1,1), sl('na','New share of A (parts)',1,9,1,3), sl('nb','New share of B (parts)',1,9,1,2)],
    run:function(P){
      var t = P.a+P.b+P.c, nt = P.na+P.nb, ga = P.na/nt - P.a/t, gb = P.nb/nt - P.b/t;
      var ok = ga >= -1e-9 && gb >= -1e-9;
      return { outs:[['Gain of A', (ga < 0 ? '− ' : '') + ratioFr(Math.abs(ga))], ['Gain of B', (gb < 0 ? '− ' : '') + ratioFr(Math.abs(gb))], ['Gaining ratio A : B', ok ? ratio([Math.max(0,ga), Math.max(0,gb)]) : 'one partner sacrifices']],
        work:['A: ' + P.na + '/' + nt + ' − ' + P.a + '/' + t, 'B: ' + P.nb + '/' + nt + ' − ' + P.b + '/' + t, 'The gains together equal C’s old share of ' + P.c + '/' + t + '.'],
        chart:pie('Shares after retirement', [['A', Math.round(P.na/nt*1000)/10], ['B', Math.round(P.nb/nt*1000)/10]], P.na + ' : ' + P.nb, 'new ratio', '%') };
    } }];

  L['b1c5-2'] = [{ title:'What is due to the retiring partner', hint:'Add what the partner is entitled to, subtract what is owed, then see the loan instalments.',
    inputs:[sl('cap','Capital balance',0,3000000,10000,200000,'₹'), sl('gw','Share of goodwill',0,1000000,5000,30000,'₹'), sl('rv','Share of reserves and revaluation profit',0,1000000,5000,20000,'₹'), sl('dr','Drawings, losses and other debits',0,1000000,5000,10000,'₹'),
      sl('now','Paid at once',0,3000000,10000,60000,'₹'), sl('k','Yearly instalments for the loan',1,6,1,3), sl('i','Interest on loan',0,18,0.5,6,'% p.a.')],
    run:function(P){
      var due = P.cap + P.gw + P.rv - P.dr, loan = Math.max(0, due - P.now), each = loan/P.k, bal = loan, rows = [], d = [];
      for(var y = 1; y <= P.k; y++){ var int = bal*P.i/100; rows.push('Year ' + y + ': instalment ' + r(each) + ' + interest ' + r(int) + ' = **' + r(each + int) + '**'); d.push(['Year ' + y, each + int]); bal -= each; }
      return { outs:[['Amount due', due], ['Transferred to loan A/c', loan], ['First instalment', d.length ? d[0][1] : 0]],
        work:['Due = ' + n(P.cap) + ' + ' + n(P.gw) + ' + ' + n(P.rv) + ' − ' + n(P.dr) + ' = **' + r(due) + '**', 'Loan = ' + n(due) + ' − ' + n(Math.min(P.now, due)) + ' = **' + r(loan) + '**'].concat(loan ? rows : []),
        chart:bar('Instalments with interest', d) };
    } }];

  L['b1c5-3'] = [{ title:'Deceased partner’s share of profit', hint:'Profit from the last balance sheet date to the date of death, on **time** or **sales** basis.',
    inputs:[op('m','Basis',[['Time','t'],['Sales','s']],'t'), sl('p','Last year’s profit',0,2000000,5000,120000,'₹'), sl('s','Deceased partner’s share',5,60,1,30,'%'), sl('mo','Months from last balance sheet to death (time)',1,11,1,3),
      sl('ls','Last year’s sales (sales basis)',100000,20000000,100000,1200000,'₹'), sl('cs','Sales up to date of death (sales basis)',0,20000000,50000,400000,'₹')],
    run:function(P){
      var est, work;
      if(P.m === 't'){ est = P.p*P.mo/12; work = ['Profit for the period = ' + n(P.p) + ' × ' + P.mo + '/12 = **' + r(est) + '**']; }
      else { est = P.p/P.ls*P.cs; work = ['Profit per rupee of sales = ' + n(P.p) + ' ÷ ' + n(P.ls) + ' = ' + n(P.p/P.ls*100) + '%', 'Profit for the period = sales ' + r(P.cs) + ' × that rate = **' + r(est) + '**']; }
      var sh = est*P.s/100; work.push('Share = ' + n(est) + ' × ' + n(P.s) + '% = **' + r(sh) + '**, debited to Profit and Loss Suspense A/c');
      return { outs:[['Estimated profit of period', est], ['Share of deceased partner', sh]], work:work,
        chart:pie('Profit up to the date of death', [['Deceased partner', Math.round(sh)], ['Other partners', Math.round(est - sh)]], r(est), 'estimated profit') };
    } }];

  /* ---- Unit VI: dissolution ---- */
  L['b1c6-0'] = [{ title:'Order of payment on dissolution', hint:'Change the cash available and watch who gets paid first (Section 48).',
    inputs:[sl('cash','Cash available',0,3000000,10000,500000,'₹'), sl('ol','Debts to outsiders',0,2000000,10000,300000,'₹'), sl('pl','Partner’s loan to firm',0,1000000,10000,80000,'₹'), sl('cap','Partners’ capitals',0,2000000,10000,200000,'₹')],
    run:function(P){
      var x = P.cash, a = Math.min(x, P.ol); x -= a; var b = Math.min(x, P.pl); x -= b; var c = Math.min(x, P.cap); x -= c;
      return { outs:[['1. Outsiders paid', a], ['2. Partner’s loan paid', b], ['3. Capitals paid', c], ['4. Surplus', x]],
        work:['Outside debts first: ' + r(a) + ' of ' + r(P.ol), 'Then partner’s loan: ' + r(b) + ' of ' + r(P.pl), 'Then capitals: ' + r(c) + ' of ' + r(P.cap), x > 0 ? 'The surplus of ' + r(x) + ' is shared in the profit-sharing ratio.' : 'Nothing is left as surplus.'],
        chart:pie('Where the cash goes', [['Outsiders', a], ['Partner’s loan', b], ['Capitals', c], ['Surplus', x]], r(P.cash), 'available') };
    } }];

  L['b1c6-1'] = [{ title:'Realisation profit or loss', hint:'Assets go in at book value; the Account then records what was realised and paid.',
    inputs:[sl('bv','Book value of assets transferred (other than cash)',0,3000000,10000,500000,'₹'), sl('re','Amount realised',0,3000000,10000,540000,'₹'), sl('li','Outside liabilities transferred',0,2000000,10000,150000,'₹'),
      sl('pd','Liabilities actually paid',0,2000000,10000,145000,'₹'), sl('ex','Realisation expenses',0,200000,1000,8000,'₹'), op('k','Ratio A : B',RATIO2,0.6)],
    run:function(P){
      var dr = P.bv + P.pd + P.ex, cr = P.li + P.re, x = cr - dr;
      return { outs:[[x >= 0 ? 'Profit on realisation' : 'Loss on realisation', Math.abs(x)], ['A’s share', Math.abs(x)*P.k], ['B’s share', Math.abs(x)*(1-P.k)]],
        work:['Debit = assets ' + n(P.bv) + ' + payments ' + n(P.pd) + ' + expenses ' + n(P.ex) + ' = **' + r(dr) + '**', 'Credit = liabilities ' + n(P.li) + ' + assets realised ' + n(P.re) + ' = **' + r(cr) + '**', (x >= 0 ? 'Profit' : 'Loss') + ' = **' + r(Math.abs(x)) + '**, moved to partners’ capital A/cs'],
        chart:bar('Two sides of the Realisation Account', [['Debit side', dr], ['Credit side', cr]]) };
    } }];

  /* ---- Unit VII: share capital ---- */
  L['b2c7-1'] = [{ title:'Over-subscription and pro-rata allotment', hint:'Excess application money is adjusted against allotment.',
    inputs:[sl('off','Shares offered',1000,100000,1000,20000), sl('app','Shares applied',1000,200000,1000,30000), sl('a','Application money per share',1,100,1,3,'₹'), sl('al','Allotment money per share',1,100,1,5,'₹')],
    run:function(P){
      var app = Math.max(P.app, 0), off = P.off, ex = Math.max(0, app - off)*P.a, due = Math.min(app, off)*P.al, adj = Math.min(ex, due), ref = ex - adj;
      return { outs:[['Application money received', app*P.a], ['Excess over shares allotted', ex], ['Adjusted on allotment', adj], ['Still due on allotment', due - adj], ['Refunded', ref]],
        work:[app > off ? 'Pro-rata ratio, applied : allotted = ' + ratio([app/10000, off/10000]) : 'No over-subscription' + (app < off ? ' (under-subscription: check the 90% minimum: ' + n(app/off*100) + '% received)' : ''),
          'Received = ' + n(app) + ' × ' + n(P.a) + ' = **' + r(app*P.a) + '**', 'Allotment due = ' + n(Math.min(app, off)) + ' × ' + n(P.al) + ' = **' + r(due) + '**, less excess ' + r(adj) + ' = **' + r(due - adj) + '**'],
        chart:pie('What happens to the application money', [['Share capital on application', Math.min(app, off)*P.a], ['Adjusted on allotment', adj], ['Refunded', ref]], r(app*P.a), 'received') };
    } }];

  L['b2c7-2'] = [{ title:'Forfeiture, re-issue and capital reserve', hint:'Shares of ₹10 each, fully called up. Change what was paid and the re-issue price.',
    inputs:[sl('n','Shares forfeited',10,100000,10,200), sl('p','Amount already paid per share',0,9,0.5,6,'₹'), sl('m','Shares re-issued',0,100000,10,150), sl('rp','Re-issue price per share',0,15,0.5,8,'₹')],
    run:function(P){
      var m = Math.min(P.m, P.n), F = 10, forf = P.n*P.p, disc = Math.max(0, F - P.rp)*m, prem = Math.max(0, P.rp - F)*m, onre = m*P.p, cr = onre - disc, left = forf - onre;
      if(disc > onre + 1e-9) return { outs:[['Result','Not allowed']], work:['The discount on re-issue (₹' + n(F - P.rp) + ' a share) cannot exceed the amount forfeited on that share (₹' + n(P.p) + ').'] };
      return { outs:[['Credited to Share Forfeiture', forf], ['Discount on re-issue', disc], ['To Capital Reserve', cr], ['Left in Share Forfeiture', left]],
        work:['Forfeiture: Share Capital Dr. ' + r(P.n*F) + ', To Share Forfeiture ' + r(forf) + ', To Calls in Arrears ' + r(P.n*F - forf),
          'Re-issue: Bank ' + r(m*P.rp) + (disc ? ', Share Forfeiture ' + r(disc) : '') + ' Dr., To Share Capital ' + r(m*F) + (prem ? ', To Securities Premium ' + r(prem) : ''),
          'Capital reserve = ' + n(onre) + ' − ' + n(disc) + ' = **' + r(cr) + '**'],
        chart:pie('Where the forfeited money goes', [['Discount on re-issue', disc], ['Capital reserve', cr], ['Still in forfeiture A/c', left]], r(forf), 'forfeited') };
    } }];

  /* ---- Unit VIII: debentures ---- */
  L['b2c8-1'] = [{ title:'Issue of debentures: par, premium, discount', hint:'₹100 debentures. Set the issue price and any premium payable on redemption.',
    inputs:[sl('n','Number of debentures',100,100000,100,1000), sl('ip','Issue price per debenture',80,130,1,95,'₹'), sl('rp','Premium on redemption per debenture',0,20,1,5,'₹')],
    run:function(P){
      var face = P.n*100, cash = P.n*P.ip, disc = Math.max(0, 100 - P.ip)*P.n, prem = Math.max(0, P.ip - 100)*P.n, red = P.rp*P.n, loss = disc + red;
      var dr = ['Bank ' + r(cash)]; if(loss) dr.push((red ? 'Loss on Issue of Debentures ' : 'Discount on Issue of Debentures ') + r(loss));
      var cr = ['Debentures ' + r(face)]; if(prem) cr.push('Securities Premium ' + r(prem)); if(red) cr.push('Premium on Redemption ' + r(red));
      return { outs:[['Cash received', cash], [prem ? 'Securities premium' : 'Discount on issue', prem || disc], ['Total loss on issue', loss]],
        work:['**Dr.** ' + dr.join(' ; '), '**Cr.** ' + cr.join(' ; '), 'Check: ' + n(cash + loss) + ' = ' + n(face + prem + red)],
        chart:pie('Debit side of the entry', [['Cash received', cash], ['Discount', disc], ['Premium on redemption', red]], r(face + prem + red), 'each side') };
    } }];

  L['b2c8-2'] = [{ title:'Interest on debentures with TDS', hint:'Interest is charged on the **face** value, whatever the issue price.',
    inputs:[sl('f','Face value of debentures',10000,20000000,10000,1000000,'₹'), sl('i','Coupon rate',1,18,0.5,9,'% p.a.'), sl('t','Tax deducted at source',0,30,1,10,'%'), op('m','Period',[['Half year',6],['One year',12],['One quarter',3]],6)],
    run:function(P){
      var int = P.f*P.i/100*P.m/12, tds = int*P.t/100;
      return { outs:[['Gross interest', int], ['TDS to government', tds], ['Paid to holders', int - tds]],
        work:['Interest = ' + n(P.f) + ' × ' + n(P.i) + '% × ' + P.m + '/12 = **' + r(int) + '**', 'TDS = ' + n(int) + ' × ' + n(P.t) + '% = **' + r(tds) + '**', 'Debenture Interest Dr. ' + r(int) + ', To Debentureholders ' + r(int - tds) + ', To TDS Payable ' + r(tds)],
        chart:pie('Split of the interest', [['Debentureholders', int - tds], ['TDS', tds]], r(int), 'interest') };
    } }];

  /* ---- Unit IX: financial statements ---- */
  L['b2c9-1'] = [{ title:'Balance sheet composition', hint:'Change the sources of funds and see each share of the total.',
    inputs:[sl('sc','Share capital',0,10000000,50000,1000000,'₹'), sl('rs','Reserves and surplus',-2000000,10000000,50000,300000,'₹'), sl('ncl','Non-current liabilities',0,10000000,50000,500000,'₹'), sl('cl','Current liabilities',0,10000000,50000,200000,'₹'), sl('nca','Non-current assets',0,30000000,50000,1400000,'₹')],
    run:function(P){
      var sf = P.sc + P.rs, tot = sf + P.ncl + P.cl, ca = tot - P.nca;
      return { outs:[['Shareholders’ funds', sf], ['Total of equity and liabilities', tot], ['Current assets (balancing)', ca]],
        work:['Shareholders’ funds = ' + n(P.sc) + ' + ' + n(P.rs) + ' = **' + r(sf) + '**', 'Total = ' + n(sf) + ' + ' + n(P.ncl) + ' + ' + n(P.cl) + ' = **' + r(tot) + '**', 'Total assets must equal this, so current assets = ' + n(tot) + ' − ' + n(P.nca) + ' = **' + r(ca) + '**'],
        chart:pie('Equity and liabilities', [['Shareholders’ funds', Math.max(0, sf)], ['Non-current liabilities', P.ncl], ['Current liabilities', P.cl]], r(tot), 'total') };
    } }];

  L['b2c9-2'] = [{ title:'Statement of Profit and Loss, line by line', hint:'Change any line and follow the profit down to the bottom.',
    inputs:[sl('rev','Revenue from operations',0,20000000,50000,2000000,'₹'), sl('oi','Other income',0,2000000,10000,50000,'₹'), sl('mat','Cost of materials consumed',0,10000000,25000,900000,'₹'), sl('emp','Employee benefit expenses',0,5000000,10000,300000,'₹'),
      sl('fin','Finance costs',0,2000000,5000,50000,'₹'), sl('dep','Depreciation and amortisation',0,2000000,5000,100000,'₹'), sl('oth','Other expenses',0,5000000,10000,200000,'₹'), sl('t','Tax rate',0,50,1,30,'%')],
    run:function(P){
      var ti = P.rev + P.oi, te = P.mat + P.emp + P.fin + P.dep + P.oth, pbt = ti - te, tax = Math.max(0, pbt)*P.t/100;
      return { outs:[['I + II. Total revenue', ti], ['IV. Total expenses', te], ['V. Profit before tax', pbt], ['VII. Profit after tax', pbt - tax]],
        work:['Total revenue = ' + n(P.rev) + ' + ' + n(P.oi) + ' = **' + r(ti) + '**', 'Total expenses = **' + r(te) + '**', 'Profit before tax = ' + n(ti) + ' − ' + n(te) + ' = **' + r(pbt) + '**', 'Tax ' + r(tax) + ' → profit after tax **' + r(pbt - tax) + '**'],
        chart:pie('Where the revenue goes', [['Materials', P.mat], ['Employees', P.emp], ['Finance cost', P.fin], ['Depreciation', P.dep], ['Other expenses', P.oth], ['Tax', tax], ['Profit after tax', Math.max(0, pbt - tax)]], r(ti), 'total revenue') };
    } }];

  /* ---- Unit X: comparative and common size ---- */
  L['b2c10-1'] = [{ title:'Comparative statement maker', hint:'Two years side by side: **absolute change** first, then **percentage change** on the earlier year.',
    inputs:[sl('r1','Revenue: previous year',100000,20000000,50000,2000000,'₹'), sl('r2','Revenue: current year',100000,20000000,50000,2500000,'₹'), sl('e1','Expenses: previous year',0,20000000,50000,1500000,'₹'), sl('e2','Expenses: current year',0,20000000,50000,1800000,'₹'), sl('t','Tax rate',0,50,1,30,'%')],
    run:function(P){
      function row(name, a, b){ return name + ': ' + r(a) + ' → ' + r(b) + ' | change **' + r(b - a) + '** (' + (a ? n((b - a)/Math.abs(a)*100) + '%' : '—') + ')'; }
      var p1 = P.r1 - P.e1, p2 = P.r2 - P.e2, t1 = Math.max(0, p1)*P.t/100, t2 = Math.max(0, p2)*P.t/100;
      return { outs:[['Revenue change', (P.r2 - P.r1)/P.r1*100, '%'], ['Profit after tax change', p1 - t1 > 0 ? ((p2 - t2) - (p1 - t1))/(p1 - t1)*100 : 0, '%']],
        work:[row('Revenue', P.r1, P.r2), row('Expenses', P.e1, P.e2), row('Profit before tax', p1, p2), row('Tax', t1, t2), row('Profit after tax', p1 - t1, p2 - t2)],
        chart:bar('Previous year against current year', [['Revenue (previous)', P.r1], ['Revenue (current)', P.r2], ['Profit after tax (previous)', p1 - t1], ['Profit after tax (current)', p2 - t2]]) };
    } }];

  L['b2c10-2'] = [{ title:'Common size statement: everything as % of revenue', hint:'Revenue from operations is **100%**.',
    inputs:[sl('rev','Revenue from operations',100000,20000000,50000,2000000,'₹'), sl('mat','Cost of materials',0,20000000,25000,1100000,'₹'), sl('emp','Employee cost',0,10000000,25000,300000,'₹'), sl('oth','Other expenses',0,10000000,25000,200000,'₹'), sl('t','Tax rate',0,50,1,30,'%')],
    run:function(P){
      var pbt = P.rev - P.mat - P.emp - P.oth, tax = Math.max(0, pbt)*P.t/100, pc = function(x){ return n(x/P.rev*100) + '%'; };
      return { outs:[['Profit before tax', pbt/P.rev*100, '%'], ['Profit after tax', (pbt - tax)/P.rev*100, '%']],
        work:['Revenue 100%', 'Materials ' + pc(P.mat) + ' | Employees ' + pc(P.emp) + ' | Other ' + pc(P.oth), 'Profit before tax ' + pc(pbt) + ' | Tax ' + pc(tax) + ' | Profit after tax ' + pc(pbt - tax)],
        chart:pie('Each rupee of revenue', [['Materials', P.mat], ['Employees', P.emp], ['Other expenses', P.oth], ['Tax', tax], ['Profit after tax', Math.max(0, pbt - tax)]], '100%', 'of revenue') };
    } }];

  /* ---- Unit XI: ratios ---- */
  L['b2c11-1'] = [{ title:'Liquidity ratios', hint:'Try to push the current ratio to **2 : 1** and the quick ratio to **1 : 1**.',
    inputs:[sl('inv','Inventories',0,5000000,10000,200000,'₹'), sl('tr','Trade receivables',0,5000000,10000,150000,'₹'), sl('cash','Cash and cash equivalents',0,5000000,10000,90000,'₹'), sl('pre','Prepaid expenses and advance tax',0,1000000,5000,10000,'₹'), sl('cl','Current liabilities',10000,5000000,10000,225000,'₹')],
    run:function(P){
      var ca = P.inv + P.tr + P.cash + P.pre, qa = ca - P.inv - P.pre;
      return { outs:[['Current ratio', n(ca/P.cl) + ' : 1'], ['Quick ratio', n(qa/P.cl) + ' : 1'], ['Working capital', ca - P.cl]],
        work:['Current assets = **' + r(ca) + '** → current ratio = ' + n(ca) + ' ÷ ' + n(P.cl) + ' = **' + n(ca/P.cl) + '**', 'Quick assets = ' + n(ca) + ' − ' + n(P.inv) + ' − ' + n(P.pre) + ' = **' + r(qa) + '** → quick ratio = **' + n(qa/P.cl) + '**'],
        chart:pie('Make-up of current assets', [['Inventories', P.inv], ['Receivables', P.tr], ['Cash', P.cash], ['Prepaid and advance tax', P.pre]], r(ca), 'current assets') };
    } }];

  L['b2c11-2'] = [{ title:'Solvency ratios', hint:'Raise the long-term debt and watch every ratio react.',
    inputs:[sl('eq','Shareholders’ funds',10000,20000000,50000,800000,'₹'), sl('ltd','Long-term debt',10000,20000000,50000,400000,'₹'), sl('cl','Current liabilities',0,10000000,50000,200000,'₹'), sl('pbit','Profit before interest and tax',0,10000000,10000,200000,'₹'), sl('i','Interest rate on long-term debt',1,20,0.5,10,'%')],
    run:function(P){
      var ta = P.eq + P.ltd + P.cl, ce = P.eq + P.ltd, int = P.ltd*P.i/100;
      return { outs:[['Debt-equity', n(P.ltd/P.eq) + ' : 1'], ['Debt to capital employed', n(P.ltd/ce) + ' : 1'], ['Proprietary ratio', n(P.eq/ce) + ' : 1'], ['Total assets to debt', n(ta/P.ltd) + ' : 1'], ['Interest coverage', n(P.pbit/int) + ' times']],
        work:['Capital employed = ' + n(P.eq) + ' + ' + n(P.ltd) + ' = **' + r(ce) + '**; total assets = **' + r(ta) + '**', 'Proprietary ratio = shareholders’ funds ÷ capital employed; total assets to debt = total assets ÷ long-term debt', 'Interest = ' + n(P.ltd) + ' × ' + n(P.i) + '% = **' + r(int) + '**; coverage = ' + n(P.pbit) + ' ÷ ' + n(int) + ' = **' + n(P.pbit/int) + '**'],
        chart:pie('Who finances the assets', [['Shareholders', P.eq], ['Long-term debt', P.ltd], ['Current liabilities', P.cl]], r(ta), 'total assets') };
    } }];

  L['b2c11-3'] = [{ title:'Turnover ratios and days', hint:'A higher turnover means fewer days tied up.',
    inputs:[sl('cor','Cost of revenue from operations',10000,50000000,50000,1200000,'₹'), sl('oi','Opening inventory',0,5000000,10000,180000,'₹'), sl('ci','Closing inventory',0,5000000,10000,220000,'₹'), sl('cs','Net credit revenue from operations',10000,50000000,50000,1500000,'₹'), sl('atr','Average trade receivables',1000,10000000,10000,250000,'₹')],
    run:function(P){
      var ai = (P.oi + P.ci)/2 || 1, it = P.cor/ai, tt = P.cs/P.atr;
      return { outs:[['Inventory turnover', n(it) + ' times'], ['Days of inventory', n(365/it) + ' days'], ['Receivables turnover', n(tt) + ' times'], ['Collection period', n(365/tt) + ' days']],
        work:['Average inventory = (' + n(P.oi) + ' + ' + n(P.ci) + ') ÷ 2 = **' + r(ai) + '**', 'Inventory turnover = ' + n(P.cor) + ' ÷ ' + n(ai) + ' = **' + n(it) + '**', 'Receivables turnover = ' + n(P.cs) + ' ÷ ' + n(P.atr) + ' = **' + n(tt) + '**'],
        chart:bar('Days money stays locked', [['In inventory', 365/it], ['In receivables', 365/tt]], ' days') };
    } }];

  L['b2c11-4'] = [{ title:'Profitability ratios', hint:'Operating ratio + operating profit ratio always makes **100%**.',
    inputs:[sl('rev','Revenue from operations',10000,50000000,50000,1000000,'₹'), sl('cor','Cost of revenue from operations',0,50000000,10000,600000,'₹'), sl('opx','Operating expenses',0,20000000,10000,150000,'₹'), sl('int','Interest on long-term debt',0,5000000,5000,40000,'₹'), sl('t','Tax rate',0,50,1,30,'%'), sl('ce','Capital employed',10000,50000000,50000,1250000,'₹')],
    run:function(P){
      var gp = P.rev - P.cor, op = gp - P.opx, np = (op - P.int) - Math.max(0, op - P.int)*P.t/100;
      return { outs:[['Gross profit ratio', gp/P.rev*100, '%'], ['Operating ratio', (P.cor + P.opx)/P.rev*100, '%'], ['Operating profit ratio', op/P.rev*100, '%'], ['Net profit ratio', np/P.rev*100, '%'], ['Return on investment', op/P.ce*100, '%']],
        work:['Gross profit = ' + n(P.rev) + ' − ' + n(P.cor) + ' = **' + r(gp) + '**', 'Operating profit = ' + n(gp) + ' − ' + n(P.opx) + ' = **' + r(op) + '**', 'Net profit after interest and tax = **' + r(np) + '**', 'ROI uses profit before interest and tax ÷ capital employed'],
        chart:pie('Each rupee of revenue', [['Cost of revenue', P.cor], ['Operating expenses', P.opx], ['Interest and tax', Math.max(0, op - np)], ['Net profit', Math.max(0, np)]], r(P.rev), 'revenue') };
    } }];

  /* ---- Unit XII: cash flow ---- */
  L['b2c12-2'] = [{ title:'Cash from operating activities (indirect method)', hint:'Start with profit, undo non-cash and non-operating items, then adjust working capital.',
    inputs:[sl('np','Net profit before tax and extraordinary items',-1000000,10000000,10000,300000,'₹'), sl('dep','Depreciation',0,2000000,5000,50000,'₹'), sl('gain','Gain on sale of fixed asset',0,500000,1000,10000,'₹'), sl('int','Interest paid on borrowings',0,500000,1000,20000,'₹'),
      sl('di','Change in inventory (+ increase)',-500000,500000,5000,30000,'₹'), sl('dr','Change in trade receivables (+ increase)',-500000,500000,5000,20000,'₹'), sl('dp','Change in trade payables (+ increase)',-500000,500000,5000,15000,'₹'), sl('tax','Income tax paid',0,2000000,5000,60000,'₹')],
    run:function(P){
      var op = P.np + P.dep - P.gain + P.int, gen = op - P.di - P.dr + P.dp, cfo = gen - P.tax;
      return { outs:[['Operating profit before working capital changes', op], ['Cash generated from operations', gen], [cfo >= 0 ? 'Cash from operating activities' : 'Cash used in operating activities', Math.abs(cfo)]],
        work:['Operating profit = ' + n(P.np) + ' + ' + n(P.dep) + ' − ' + n(P.gain) + ' + ' + n(P.int) + ' = **' + r(op) + '**', 'Inventory ' + r(-P.di) + ' | Receivables ' + r(-P.dr) + ' | Payables ' + r(P.dp) + ' → **' + r(gen) + '**', 'Less tax ' + r(P.tax) + ' → **' + r(cfo) + '**'],
        chart:bar('Adjustments to profit', [['Profit before tax', P.np], ['Depreciation', P.dep], ['Gain on sale', -P.gain], ['Interest', P.int], ['Inventory', -P.di], ['Receivables', -P.dr], ['Payables', P.dp], ['Tax paid', -P.tax]]) };
    } }];

  L['b2c12-3'] = [{ title:'Fixed asset account: find the hidden cash flow', hint:'Purchase is usually the balancing figure in the asset account.',
    inputs:[sl('o','Opening balance (net)',0,20000000,10000,500000,'₹'), sl('c','Closing balance (net)',0,20000000,10000,650000,'₹'), sl('d','Depreciation for the year',0,3000000,5000,60000,'₹'), sl('bv','Book value of asset sold',0,3000000,5000,40000,'₹'), sl('sp','Sale proceeds',0,3000000,5000,48000,'₹')],
    run:function(P){
      var buy = P.c + P.d + P.bv - P.o, g = P.sp - P.bv;
      return { outs:[['Purchase (cash outflow)', buy], ['Sale (cash inflow)', P.sp], [g >= 0 ? 'Gain on sale' : 'Loss on sale', Math.abs(g)], ['Net cash from investing', P.sp - buy]],
        work:['Purchase = closing ' + n(P.c) + ' + depreciation ' + n(P.d) + ' + book value sold ' + n(P.bv) + ' − opening ' + n(P.o) + ' = **' + r(buy) + '**', (g >= 0 ? 'Gain ' : 'Loss ') + r(Math.abs(g)) + (g >= 0 ? ' is **subtracted**' : ' is **added back**') + ' in operating activities'],
        chart:bar('Investing cash flows', [['Sale of asset', P.sp], ['Purchase of asset', -buy]]) };
    } }];

  /* ---- Unit XIII: computerised accounting ---- */
  L['b2c13-2'] = [{ title:'Try spreadsheet functions', hint:'Cells B2 to B4 hold three sales figures. See what each formula returns.',
    inputs:[sl('a','Cell B2',0,100000,500,12000), sl('b','Cell B3',0,100000,500,8000), sl('c','Cell B4',0,100000,500,15000), sl('t','Target used in IF',0,300000,1000,30000)],
    run:function(P){
      var v = [P.a,P.b,P.c], s = P.a+P.b+P.c;
      return { outs:[['=SUM(B2:B4)', s, ''], ['=AVERAGE(B2:B4)', s/3, ''], ['=MAX(B2:B4)', Math.max.apply(null, v), ''], ['=MIN(B2:B4)', Math.min.apply(null, v), ''], ['=IF(SUM(B2:B4)>=' + P.t + ',"Met","Short")', s >= P.t ? 'Met' : 'Short']],
        work:['A formula starts with **=** and recalculates when a cell changes.'],
        chart:bar('The three cells', [['B2', P.a], ['B3', P.b], ['B4', P.c]], '') };
    } }];

  L['b2c13-3'] = [{ title:'Payroll in a spreadsheet', hint:'The formulas below are what you would type into the cells.',
    inputs:[sl('b','Basic pay (B2)',5000,500000,500,30000,'₹'), sl('da','Dearness allowance',0,100,1,40,'% of basic'), sl('h','House rent allowance',0,50,1,24,'% of basic'), sl('pf','Provident fund deduction',0,20,0.5,12,'% of basic + DA')],
    run:function(P){
      var da = P.b*P.da/100, h = P.b*P.h/100, gross = P.b + da + h, pf = (P.b + da)*P.pf/100;
      return { outs:[['Gross pay', gross], ['Deductions', pf], ['Net pay', gross - pf]],
        work:['C2  =B2*' + n(P.da) + '%  → ' + r(da), 'D2  =B2*' + n(P.h) + '%  → ' + r(h), 'E2  =B2+C2+D2  → **' + r(gross) + '**', 'F2  =(B2+C2)*' + n(P.pf) + '%  → ' + r(pf), 'G2  =E2−F2  → **' + r(gross - pf) + '**'],
        chart:pie('Make-up of gross pay', [['Net pay', gross - pf], ['Provident fund', pf]], r(gross), 'gross pay') };
    } }];

  return L;
})();

export default ACC_LABS;
