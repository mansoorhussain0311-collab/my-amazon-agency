// All page content lives here. Edit prices and text in this file.
// c: [headline, intro, button, deliverables, FAQs, extra HTML]
const table=(h,r)=>'<div class="tw"><table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+r.map(a=>'<tr>'+a.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>';
const quote='Pricing is by quotation. Apply and we will review your requirements.';
const PAGES={
pl:{t:'Private Label & Micro Private Label',s:'Launch your brand',c:['Build a Brand. Not Just an Amazon Store.','Test demand with Micro Private Label, then build and scale with Full Private Label.','Start My Amazon Business',
['Product idea and validation','Competitor and profit analysis','Supplier sourcing and samples','Branding and packaging','Listing SEO and images','FBA shipment coordination','PPC launch and initial selling support','Full PL: advanced differentiation, plus trademark and Brand Registry assistance where eligible'],
[['Must I start with Micro Private Label?','No. With sufficient capital you can choose Full Private Label directly.']],
table(['Package','UAE investment','USA investment','Service fee'],[['Micro Private Label','AED 5,000 min.','$5,000 min.','$500'],['Full Private Label','AED 15,000 min.','$10,000 min.','$2,000']])+'<h3>Phase 1: test and validate</h3><p>Learn Amazon, test real market demand and find promising products before a larger brand investment.</p><h3>Phase 2: build and scale</h3><p>Complete brand development and product differentiation.</p><p>Data-driven research, dedicated specialists, and you own your business and brand.</p>']},
wholesale:{t:'Amazon Wholesale FBA',s:'Sell established brands',c:['Sell Established Brands. Build a Sustainable Business.','Custom quotations for launch, sourcing, exclusivity and management.','Build My Wholesale Business',
['Business setup','Advanced product research and profitability analysis','Authorized brand and distributor sourcing','Brand approval and exclusivity negotiations','Inventory planning and FBA logistics','Ongoing account management'],[['Is exclusivity guaranteed?','No. The brand decides.']],'']},
llc:{t:'LLC & Business Formation',s:'Register your company',c:['Your Global Business Starts Here.','US LLC formation. UK LTD and UAE free zone setup are available by quotation.','Register My Company',
['LLC registration and documents','Operating agreement','Registered agent and business address','EIN assistance','Amazon Seller Central setup assistance','Payoneer business account application assistance'],
[['Are there later costs?','Yes. Annual renewals and tax obligations apply.'],['Is approval certain?','No. Amazon, Payoneer and government bodies set their own approval requirements.']],
table(['US state','Package price'],[['Texas','$550'],['Wyoming','$390'],['Montana','$250'],['New Mexico','$280']])]},
ppc:{t:'Amazon PPC Management',s:'Advertise strategically',c:['Stop Wasting Ad Spend. Start Advertising Strategically.',quote,'Request My PPC Audit',
['PPC audit and keyword research','Campaign structure and bid optimization','Negative and ASIN targeting','Launch campaigns','AI-assisted analysis','ACoS, TACoS and ROAS reporting'],[['Do you guarantee a target ACoS?','No. Results depend on the product, price, listing and competition.']],'']},
research:{t:'Product Research',s:'Data-driven research',c:['Research Before You Invest.',quote,'Apply for Product Research',
['Demand and competition review','Helium 10 and Jungle Scout analysis','Profit calculation','Shortlist with risks explained'],[['Will the product definitely sell?','No. Research lowers risk but cannot remove it.']],'']},
approval:{t:'Brand Approval & Exclusivity',s:'Wholesale approvals',c:['Open the Door to Established Brands.',quote,'Apply for Brand Approval',
['Eligibility check','Genuine invoice and document review','Distributor and brand outreach','Exclusivity proposal'],[['Is approval guaranteed?','No. Amazon and the brand make the decision.']],'']},
reinstate:{t:'Account Reinstatement',s:'Suspended accounts',c:['A Clear Plan for Your Appeal.',quote,'Apply for Reinstatement Help',
['Suspension notice review','Document verification','Plan of Action','Appeal writing'],[['Will my account be restored?','This cannot be guaranteed. Amazon decides.']],'']},
creation:{t:'Account Creation',s:'Professional setup',c:['Set Up Your Seller Account Correctly.',quote,'Apply for Account Setup',
['Document checklist','Marketplace selection','Billing setup','Identity verification guidance'],[['Is verification guaranteed?','No. Amazon reviews every application.']],'']},
management:{t:'Full Account Management',s:'End-to-end handling',c:['Your Store, Managed Day to Day.',quote,'Apply for Management',
['Daily operations monitoring','Inventory management','PPC optimization','Account health checks'],[],'']},
mentorship:{t:'Mentorship',s:'Live group and 1-on-1',c:['Learn From Real Business Experience. Not Just Theory.','Mentor: Mubeen Khan, Founder of ScaleZone.','Enroll Now',
['Live group: practical assignments, group Q&A and a structured roadmap','1-on-1: personalized strategy, individual feedback and product evaluation'],[],
'<img class="mentor" src="Profile.jpg.jpeg" alt="Mubeen Khan"><div class="cards"><div class="focal">Private Label, live group<s>PKR 25,000</s><b>PKR 16,900</b></div><div>Private Label, 1-on-1<b>PKR 50,000</b></div><div>Wholesale FBA USA, live group<b>PKR 18,500</b></div><div>Wholesale FBA USA, 1-on-1<b>PKR 35,000</b></div></div><h3>Private Label curriculum</h3><p>Amazon fundamentals, marketplace selection, MPL, product research and validation, sourcing, branding, packaging, logistics, listing SEO, PPC, AI tools and scaling.</p><h3>Wholesale curriculum</h3><p>USA business setup, product research, Keepa analysis, brand sourcing, outreach, approvals, exclusivity, profitability, FBA shipments and account management.</p>']},
consultation:{t:'Free 10-Minute Strategy Consultation',s:'For experienced sellers',c:['A Focused Strategy Session.','For sellers with previous Amazon experience and at least USD 10,000 available to invest. Every application is reviewed manually.','Apply for a Strategy Session',[],[],'']}
};
