Between April 2025 and July 2026 the federal government largely stopped enforcing disparate-impact theories against lenders. The duty to explain a credit decision did not go away with it. A lender that uses a machine-learning model still has to tell a declined applicant the specific principal reasons for the decision, and those reasons still have to describe the factors the model actually used. What changed is the federal basis for testing models for discriminatory effects and for searching for less discriminatory alternatives. Those tasks have moved to state law, the Fair Housing Act, private litigation and lenders' own risk management. This paper sets out what changed, what did not, what states are doing, what the research shows, and what follows for credit teams, including small-business lenders. It is analysis, not legal advice.

## Executive summary

- **The federal effects test is gone from Regulation B, but the statute is untouched.** Executive Order 14281 (April 2025) told agencies to deprioritize disparate-impact enforcement [1]. The CFPB then issued a Regulation B final rule, published April 22, 2026 and effective July 21, 2026. It deletes the effects-test language and declares that ECOA does not recognize disparate-impact liability [4][6]. A Justice Department opinion agreed in June 2026 [10]. A court challenge is in briefing through January 12, 2027 [8].
- **Bank supervisors have stopped examining for disparate impact.** The OCC did so in July 2025 [13] and the FDIC in August 2025 [14]. FHFA and DOJ rescinded related rules [15][16]. HUD has only proposed removing its Fair Housing Act effects rule [17][18]. No equivalent Federal Reserve change was found.
- **The adverse-action duties did not change.** The 2026 rule's amendatory instructions do not touch §1002.9, its commentary or Appendix C [4]. The CFPB's current commentary still requires reasons that are specific, principal and accurate to the factors actually scored, and still treats "internal standards" boilerplate as insufficient [23][24]. FCRA §615(a) credit-score and key-factor disclosures also stand, and they do not satisfy the ECOA reasons duty [24][26].
- **The CFPB's AI-specific gloss is gone.** The May 2025 withdrawal of 67 guidance documents lists Circulars 2022-03 (complex algorithms) and 2023-03 (sample forms and AI) in the Federal Register text [2]. One NCLC summary lists only 2022-03 [3]. The regulation and commentary those circulars interpreted remain in force.
- **Business-credit notices are lighter but not optional.** Notices to businesses with $1 million or less in revenue may be oral; larger businesses get written reasons only on written request within 60 days [23][24]. When reasons are given, the specificity standard is the same.
- **States are going their own way.** Massachusetts' Earnest settlement requires model inventories, fair-lending testing and interpretable models for reasons [33]. New Jersey codified disparate impact with a looser LDA standard [34], and NY DFS reaffirmed it [42]. California and Colorado impose notice, explanation and human-review duties from January 1, 2027 [36][38]. Texas requires intent and exempts financial institutions [44].
- **The evidence on explanation tools is mixed but usable.** In a FinRegLab/Stanford study, some SHAP-based tools tracked model behavior reliably and others did not, and grouping correlated features improved consistency [47][48]. Post-hoc methods often disagree [49]. Interpretable models matched black-box accuracy on the FICO HELOC benchmark [50].
- **Less discriminatory alternatives are usually there to be found.** An exact search found one in 18 of 18 benchmark audits, and the gain held out of sample in 15 of 18. On FICO HELOC data, disparity fell from 13.9% to 3.3% [52]. The Upstart monitorship found a "likely viable" alternative that the company did not adopt; the dispute was over comparable performance [54].
- **Vendor claims are mostly self-reported.** The FinRegLab study validated categories of tools, not named products [47]. FairPlay's 5–13% approval-lift figure and Zest AI's approval claims are the companies' own statements [56][58].

## Background

### How ML credit models came under two kinds of obligation

ECOA and Regulation B have long placed two separate demands on credit models. The first is explanation. When a creditor takes adverse action, the applicant is entitled to the specific principal reasons, and the Official Interpretation requires those reasons to "relate to and accurately describe" the factors actually considered or scored [24]. The second is non-discrimination: for decades Regulation B carried an effects test alongside the ban on disparate treatment, including commentary on credit scoring systems (comment 2(p)-4) [6]. The effects test drove most statistical fairness work on credit models: disparity metrics such as the adverse impact ratio (AIR), proxy analysis, and searches for a less discriminatory alternative (LDA) that serves the same business need [52][53].

Complex machine-learning models put pressure on both demands. A gradient-boosted model or neural network with hundreds of features has no points table from which to read off reasons, and in 2022 and 2023 the CFPB answered with two circulars. Circular 2022-03 said creditors using complex algorithms must still give specific reasons, and as quoted by FinRegLab it warned that validating reasons may not be possible with less interpretable models [48]. Circular 2023-03 (released September 2023) said the sample-form checklists are not exhaustive. It added that a vague label such as "purchasing history" is likely insufficient when a line is cut on behavioral spending data [30][29]. On non-discrimination, the CFPB reportedly issued 2023 supervisory findings directing institutions to consider less discriminatory models, a statement known only through a vendor blog [56].

### The 2025–2026 federal reversal, in sequence

The reversal began with Executive Order 14281, signed April 23, 2025 and published at 90 FR 17537. It sets a policy of eliminating disparate-impact liability "in all contexts to the maximum degree possible" [1]. It directs every agency to deprioritize enforcement of disparate-impact provisions. It gave ECOA and Fair Housing Act enforcers, including the CFPB, HUD and the FTC, 45 days to review pending disparate-impact matters. It also asks the Attorney General to determine whether federal law preempts state disparate-impact laws [1]. The order does not amend ECOA or Regulation B, and it does not name the OCC, FDIC or Federal Reserve [1]. No published Attorney General report under section 5(b) and no preemption determination under section 7(a) could be located.

Over the next fifteen months the CFPB withdrew its guidance (May 2025) [2], the OCC and FDIC changed their exams (mid-2025) [13][14], DOJ and FHFA rescinded rules (December 2025 and March 2026) [15][16], the bank regulators replaced model-risk guidance (April 2026) [19], and the CFPB's Regulation B rule took effect (July 2026) [4]. States moved the other way over the same period, from the Massachusetts Earnest settlement in July 2025 [32] to the California and Colorado compliance dates of January 1, 2027 [36][38].

![Timeline of federal disparate-impact rollback actions and state actions from April 2025 to January 2027](research/explaining-ml-credit-decisions-fair-lending-rollback/fig1-timeline.svg)

*Figure 1. Federal and state actions, April 2025 to January 2027. Federal items from [1][2][4][6][8][10][12][13][14][15][16][18][19]; state items from [32][34][36][38][40][42][44][45]. Hollow markers are proposals, pending litigation or scheduled dates; the Colorado rules were adopted but their filing is unconfirmed [40]. Timeline by the author.*

The CFPB also operated under a funding cloud. Three district courts rejected an OLC reading of its funding statute that would have left it without Federal Reserve funds, and the Bureau requested funds under protest [11]. Its current fair-lending staffing is unknown. For lenders, the practical question is less whether the CFPB will bring a disparate-impact case (under its own rule it will not) and more who else might.

## What changed and what did not

### The Regulation B rule removes the effects test but not the explanation duty

The 2026 final rule (FR Doc. 2026-07804, Docket CFPB-2025-0039) does four things [4][6]:

- It deletes the effects-test language from §1002.6(a), its commentary and comment 2(p)-4, and adds a statement that ECOA does not recognize the effects test.
- It keeps disparate treatment, including the intentional use of a facially neutral proxy. Under the new text, a neutral practice is unlawful only if it is a proxy designed or applied with intent, and statistical disparity alone does not establish a violation [7].
- It narrows discouragement (§1002.4(b)) to statements showing intent to discriminate, judged by a reasonable-person standard [6][7].
- It bars for-profit special purpose credit programs from using race, color, national origin or sex as eligibility criteria [6].

One citation detail is uncertain. The govinfo PDF begins at page 21620, which implies 91 FR 21620. That page number was read from the PDF header and was not confirmed on a federalregister.gov citation page [5].

Just as important is what the rule leaves alone. Its amendatory instructions revise §§1002.4(b), 1002.6(a), 1002.8 and 1002.15(d)(1)(ii) and the comments to 2(p), 4(b), 6(a) and 8(a)–(c). Nothing in them refers to §1002.9, Appendix C or any §1002.9 comment [4]. The CFPB's eRegulations site carries a §1002.9 interpretation version dated July 21, 2026, marked current, whose 9(a)(3) and 9(b)(2) comments match the long-standing text [24]. The new date most likely reflects a version cut for the whole supplement, though no line-by-line comparison was done.

Husch Blackwell reads the rule as leaving creditors free to continue proxy analysis and demographic outcome monitoring [6]. Because intentional proxy discrimination stays unlawful, that monitoring is how a lender would detect a model that has learned a proxy.

### The circulars are withdrawn; the commentary they interpreted is not

The CFPB's May 2025 withdrawal notice (90 FR 20084) lists both Circular 2023-03, on adverse-action requirements and the proper use of sample forms, and Circular 2022-03, on adverse action for complex algorithms. The same list includes Bulletin 2012-04 on lending discrimination and several FCRA items [2]. The sources disagree on one point. NCLC's summary of the 67 withdrawn documents lists Circular 2022-03 but not 2023-03 [3]. The Federal Register notice is the primary source and lists both [2], so this paper treats both as withdrawn. The CFPB's 2023 press release on AI credit denials now carries an archived-content banner [30].

The withdrawal removes the Bureau's interpretive gloss, not the rule underneath it. Section 1002.9(b)(2) still says the statement of reasons must be specific and indicate the principal reasons. It still names reliance on the creditor's internal standards or policies as insufficient [23]. The commentary continues to require that [24]:

- reasons come only from factors actually scored, with no principal reason omitted even when its link to creditworthiness is not obvious to the applicant (comment 9(b)(2)-4);
- for scoring systems, reasons be selected by one of two "below average" methods or any method giving substantially similar results (comment 9(b)(2)-5);
- disclosing more than four reasons is generally treated as unhelpful (comment 9(b)(2)-1); and
- any automatic-denial factor that drove the decision be disclosed (comment 9(b)(2)-8).

Appendix C's sample forms are illustrative. If the factors a creditor used are not listed, it must add them or use "Other, specify," and checking the closest listed reason is not enough [25]. Much of what Circular 2023-03 said about checklists restates Appendix C, which has not been withdrawn.

Two other things survive. ECOA's private right of action is unaffected by the rule [6]. And creditors relying in good faith on the amended rule may be able to invoke ECOA's §706(e) safe harbor if a court later invalidates it, although that safe harbor would not reach Fair Housing Act claims on mortgage models [31].

### FCRA key factors remain a separate disclosure

FCRA §615(a) (15 U.S.C. 1681m(a)) was not changed. A creditor taking adverse action based in whole or in part on a consumer report must disclose any numerical credit score used and its key factors. It must also identify the consumer reporting agency and explain the consumer's right to a free report and to dispute [26]. Comment 9(b)(2)-9 makes clear that disclosing FCRA key factors does not satisfy the ECOA duty to give specific reasons. The two disclosures may be combined on Forms C-1 through C-5 [24]. A model that uses a bureau score as one input among many therefore needs two explanation layers: the score's key factors, and the creditor's own principal reasons drawn from its model.

### Supervisors stepped back on disparate impact and loosened model-risk guidance

OCC Bulletin 2025-16 (July 14, 2025) says the OCC's fair-lending supervisory process no longer includes examining for disparate-impact liability. Disparate-impact references are removed from the Fair Lending booklet, and HMDA analysis for disparate treatment continues [13]. FDIC FIL-41-2025 revised the Consumer Compliance Examination Manual so that discrimination under ECOA and the Fair Housing Act is assessed only through evidence of disparate treatment [14]. No Federal Reserve issuance doing the same was found, though one could not be ruled out; NCUA was not researched.

Model-risk guidance changed on April 17, 2026. The Federal Reserve's SR 26-2 supersedes SR 11-7 and SR 21-8. It is described as most relevant to Fed-regulated organizations above $30 billion in assets and takes a tailored, risk-based approach [19]. The FDIC rescinded FIL-22-2017 and says the new guidance sets no enforceable standards and that non-compliance will not lead to supervisory criticism [20]. The OCC issued the guidance as Bulletin 2026-13 [21]. According to Orrick, whose rescission list was not checked against the OCC bulletin itself, the package also [22]:

- rescinded OCC Bulletin 1997-24 on credit scoring model examinations;
- narrowed the model definition to exclude deterministic rule-based processes; and
- excluded generative and agentic AI, with an AI request for information planned.

No 2025–2026 rescission of the 2019 interagency statement on alternative data was found, but its status is unconfirmed [2].

### Housing and other agencies

FHFA's repeal of part 1293 removed the Enterprises' equitable housing finance plans [15]. DOJ's Title VI rescission invites other agencies to follow [16]. HUD's position is still unsettled. A January 14, 2026 proposal would remove 24 CFR 100.500, and an August 10, 2026 supplemental proposal also reaches HUD's Title VI rules, with comments due October 9, 2026 [17][18]. No HUD final rule was confirmed as of December 1, 2026. Even if HUD finalizes removal, Fair Housing Act disparate impact rests on the Supreme Court's 2015 *Inclusive Communities* decision, which a regulation cannot overrule (an inference, not a sourced finding). OLC's ECOA memo distinguishes that case [10].

No 2025–2026 federal court decision squarely deciding whether ECOA supports disparate impact was found, although the search was not exhaustive. *NFHA v. CFPB* (D.D.C., No. 1:26-cv-01820) is the vehicle for a ruling. Its plaintiffs include fair-lending analytics firms BLDS and SolasAI, and no preliminary injunction was sought. Briefing ends January 12, 2027 [8][9].

![Matrix of federal fair-lending obligations that changed, stayed the same, or remain pending as of December 2026](research/explaining-ml-credit-decisions-fair-lending-rollback/fig2-matrix.svg)

*Figure 2. What changed, what did not, and what is unsettled, as of December 1, 2026. Changed: [2][4][12][13][14][15][16][19][20]; NCLC lists only Circular 2022-03 as withdrawn [3]. Unchanged: [4][6][7][23][24][25][26]. Pending or unconfirmed: [8][17]; no Federal Reserve exam change or alternative-data statement rescission was found. Diagram by the author.*

| Obligation or practice | Status after July 21, 2026 | Basis |
|---|---|---|
| Disparate-impact (effects-test) liability under Regulation B | Removed from regulation text; rule says ECOA does not recognize it; under court challenge | [4][6][8] |
| Disparate treatment, including intentional proxies | Unchanged; expressly preserved | [6][7] |
| OCC and FDIC disparate-impact examination | Discontinued (July and August 2025) | [13][14] |
| Federal Reserve disparate-impact examination | No change found; unconfirmed | n/a |
| CFPB Circulars 2022-03 and 2023-03 | Withdrawn May 12, 2025 per Federal Register (NCLC lists only 2022-03) | [2][3] |
| §1002.9 timing and content of notices | Unchanged | [4][23] |
| Specific, accurate principal reasons (§1002.9(b)(2) and comments) | Unchanged | [23][24] |
| Appendix C ("Other, specify"; closest-reason not enough) | Unchanged | [25] |
| Business-credit notice tiers (§1002.9(a)(3)) | Unchanged | [23][24] |
| FCRA §615(a) score and key factors | Unchanged | [26] |
| Model-risk guidance (SR 11-7 / OCC 2011-12) | Replaced by SR 26-2 / OCC 2026-13; non-enforceable; credit-scoring bulletin 1997-24 rescinded (per Orrick) | [19][20][22] |
| Section 1071 small-business data | Narrowed; compliance January 1, 2028; denial reasons no longer a data point | [12] |
| HUD Fair Housing Act effects rule | Proposed for removal; final rule unconfirmed | [17][18] |
| ECOA private right of action | Unchanged | [6] |

## Small-business and business credit: lighter notices, same standard for reasons

Business credit is where lenders most often assume the explanation duty is weak. The rule text, read on the CFPB's eRegulations site, shows a tiered regime [23]:

- **Gross revenues of $1 million or less** in the preceding fiscal year (§1002.9(a)(3)(i)): the action taken may be communicated orally or in writing, and the right to a statement of reasons may be disclosed at application rather than at denial. For applications made entirely by telephone, an oral statement of the action and of the right to reasons is enough.
- **Revenues over $1 million, or trade credit, factoring and similar credit** (§1002.9(a)(3)(ii)): notice within a reasonable time, oral or written. A written statement of reasons and the ECOA notice are owed only if the applicant asks in writing within 60 days.

The commentary lets creditors rely on the applicant's own revenue statement, puts start-ups in the smaller-business tier, says bank financing of equipment or inventory is not trade credit, and allows creditors to apply the consumer rules, or the smaller-business rules, to all business credit [24]. Form C-8 gives sample language for disclosing the right to reasons at application [25].

The structure relaxes form, timing and trigger. It does not relax substance. When a business applicant receives a statement of reasons, it is the statement defined in §1002.9(b)(2), with the same specificity and accuracy requirements. That follows from the rule's structure rather than an explicit CFPB statement. Because a larger-business decline can lawfully be oral and come with no reasons unless the business asks in writing, a model's reason logic may rarely be exercised in production, which argues for validating it before it is needed.

The FCRA layer depends on whose data was used. §615(a) applies when adverse action is taken against a consumer based on a consumer report [26]. A small-business decision that relies on an owner's personal credit report, with the owner as a co-applicant, would likely trigger the score and key-factor disclosures. A decision based only on commercial bureau data on the business entity would not. A secondary summary of an informal FTC staff opinion says a notice is owed to an individual who is primarily liable but not to a mere guarantor, even when the guarantor's report drives the denial [27]; the opinion itself was not read. A 2001 FTC staff letter treats personal liability for business debt as involving the consumer, but for permissible purpose under §604, not §615 [28].

This research found no program-specific guidance from the Small Business Administration on model explanations. Lenders making SBA-guaranteed loans are creditors extending business credit, so the Regulation B tiers and FCRA rules above apply to them as to other business lenders. Section 1071's May 1, 2026 final rule raises the coverage threshold to 1,000 originations in each of two years, sets compliance for January 1, 2028, and drops denial reasons and pricing from the required data [12]. A public record of small-business denial reasons, which would have allowed outside fairness analysis of business-credit models, is off the table for now. The CFPB's 2023 statement on enforcement of the small-business lending rule was also withdrawn [2].

## States are filling the gap, unevenly

### Massachusetts: a governance template from an enforcement action

On July 10, 2025 the Massachusetts Attorney General announced a $2.5 million Assurance of Discontinuance with student lender Earnest Operations [32]. According to the AG, Earnest's AI underwriting models were not tested for disparate impact and were trained on arbitrary, discretionary human decisions. The AG also said a "Cohort Default Rate" variable penalized Black and Hispanic applicants more than White applicants, a knockout rule automatically denied applicants based on immigration status, and adverse-action notices were inaccurate [32]. These are allegations under the state consumer protection statute, and Earnest admits no wrongdoing [33].

The injunctive terms read like a model-governance specification [33]:

- a written governance system and an algorithmic oversight team with a named chair;
- an annual model inventory covering algorithms, training and test data, parameters and test results;
- annual fair-lending testing, plus testing on model updates, new models and credible complaints, and annual testing of knockout rules;
- override controls and four-year retention of account-level inputs, predictions, decisions and outcomes; and
- adverse-action notices that comply with ECOA using "interpretable models," with each decline reason validated for specificity and accuracy (¶78).

School rank and Cohort Default Rate are banned as inputs, and the immigration knockout may not be replicated inside a model. Reporting runs for several years [33]. The AOD does not name an LDA search; LDA work is implied by the testing and mitigation duties.

The ¶78 language is the most direct constraint on ML explanation found at any level of government, tying the specific-reasons standard to the choice of model.

### New Jersey: disparate impact codified, LDA standard loosened

New Jersey's Division on Civil Rights adopted disparate-impact rules under the Law Against Discrimination at N.J.A.C. 13:16, effective December 15, 2025 [34]. According to Troutman's summary [34]:

- blanket screens such as automatic credit-score or income cutoffs are risky if they disproportionately exclude protected groups;
- for housing and housing financial assistance, the covered entity must prove with empirical evidence both that the practice is necessary and that no less discriminatory alternative exists;
- automated tools get the same analysis as human processes, and vendor reliance is not a full defense (discussed mainly for employment); and
- the "equally effective" requirement for an alternative is removed, so an LDA need not match the original on cost or efficiency if it still serves the stated interest.

Holland & Knight frames the rules as preserving disparate-impact theory for lending [35]. The primary rule text was not read, so lending-specific examples are unverified.

### New York: reaffirmation through supervision

An NY DFS industry letter dated April 22, 2026 says that covered credit decisions with a disparate impact may violate Executive Law §296-a. It cites the Banking Law and Financial Services Law as enforcement authority for regulated entities [42][43]. The letter was read through Orrick's summary; it was issued the same day the federal rule was published.

### California: ADMT rights, not a fair-lending rule

California's Civil Rights Council rules on automated decision systems cover employment only. The relevant rules come from the California Privacy Protection Agency, whose regulations on automated decisionmaking technology (ADMT), approved September 23, 2025, take effect January 1, 2026, and businesses using ADMT for significant decisions must comply from January 1, 2027 [36]. "Significant decision" includes providing or denying financial or lending services. Human involvement counts only if the reviewer understands the output, weighs other information and can change the decision [37]. The rules require [37]:

- a pre-use notice, and an opt-out right unless the business offers a human appeal with authority to overturn;
- on request, plain-language information about the ADMT's logic and how its output was used; and
- risk assessments, with documentation due by April 1, 2028.

How much of this reaches lenders is uncertain. The CCPA's exemption for data covered by the Gramm-Leach-Bliley Act may carve out much lender data, leaving the rules to bite mainly on non-GLBA processing such as some marketing or alternative data. That interaction was not confirmed from a primary source. California's Attorney General separately opposed the CFPB's Regulation B proposal [46].

### Colorado: from impact assessments to explanations

Colorado's 2024 AI Act (SB 24-205) was delayed to June 30, 2026 [41]. It was then repealed and replaced by SB 26-189, the Automated Decision-Making Technology Act, signed May 14, 2026 and effective January 1, 2027 [38]. The new law drops the risk-management program, impact assessments and "high-risk AI" framing in favor of transparency. Lending is one of seven consequential-decision domains. Deployers must [38]:

- give notice before using ADMT that materially influences a consequential decision;
- give a plain-language explanation of an adverse outcome and the ADMT's role within 30 days;
- allow consumers to access and correct their data and to request meaningful human review where commercially reasonable; and
- keep records for three years.

Developers must document uses and limitations for deployers. The Attorney General enforces exclusively, with penalties up to $20,000 per violation and no private right of action [38].

Cooley reports that the 2024 law's bank exemption is gone and there is no GLBA exemption. An ECOA and FCRA safe harbor applies: providing the required federal notices satisfies the new law's notice requirements for the same decision [39]. Whether that safe harbor covers the 30-day post-adverse-outcome explanation, or only the pre-use notice, needs the statute text and final rules. The Attorney General adopted implementing rules on November 19, 2026. As of the AG's page update on November 21, 2026, they awaited a formal opinion and Secretary of State filing, after which they become final 20 days after publication [40]. Whether filing has since occurred is unconfirmed, as is the status of X.AI litigation against the earlier law [38].

### Texas and the AG coalitions

Texas went the other way. The Texas Responsible AI Governance Act, effective January 1, 2026, prohibits AI intended to discriminate. It says disparate impact alone does not show intent and states that the discrimination provision does not apply to financial institutions [44]. On the other side, a 20-attorney-general coalition led by Illinois and co-led by Maryland filed comments on December 12, 2025 opposing the CFPB's Regulation B proposal as an APA violation [45].

![Matrix comparing federal rules and six states on disparate impact, explanation duties, testing and human review for credit models](research/explaining-ml-credit-decisions-fair-lending-rollback/fig4-states.svg)

*Figure 4. Duties that bear on credit models, by jurisdiction, as of December 1, 2026. Federal [4][23]; Massachusetts [32][33]; New Jersey [34]; New York [42][43]; California [36][37]; Colorado [38][39][40]; Texas [44]. California's testing mark is partial because it requires risk assessments, not fair-lending tests, and its reach over lender data is limited by an unresolved GLBA exemption. Several entries rest on law-firm summaries rather than rule text. Diagram by the author.*

| Jurisdiction | Instrument and date | Disparate impact in credit | Explanation or notice duty for automated decisions | Testing or LDA element | Status (Dec 1, 2026) |
|---|---|---|---|---|---|
| Federal (CFPB/Reg B) | Final rule, Apr 22, 2026 | Removed from regulation; disparate treatment kept | §1002.9 specific reasons unchanged | No federal LDA duty | Effective Jul 21, 2026; litigation pending [4][8] |
| Massachusetts | Earnest AOD, Jul 10, 2025 | Alleged under c. 93A | "Interpretable models" for reasons; each reason validated | Annual and trigger-based fair-lending testing; banned inputs | Settlement in force; firm-specific [32][33] |
| New Jersey | N.J.A.C. 13:16, Dec 15, 2025 | Codified under LAD | Not specific to reasons | LDA defense without "equally effective" requirement; vendor reliance not a full defense | In effect [34] |
| New York | DFS letter, Apr 22, 2026 | Reaffirmed under Exec. Law §296-a | Not addressed in summary | Not addressed in summary | Guidance issued [42][43] |
| California | CPPA ADMT regs, approved Sep 23, 2025 | Not a fair-lending rule | Pre-use notice; access to logic; opt-out or human appeal | Risk assessments | Compliance Jan 1, 2027; GLBA interaction unclear [36][37] |
| Colorado | SB 26-189, signed May 14, 2026 | Algorithmic-discrimination duty dropped | Notice; 30-day post-adverse explanation; human review; ECOA/FCRA notice safe harbor | None (impact assessments dropped) | Effective Jan 1, 2027; AG rules adopted, filing unconfirmed [38][39][40] |
| Texas | TRAIGA, effective Jan 1, 2026 | Intent required; financial institutions exempt from discrimination provision | None found | None | In effect [44] |

The pattern is divergence, not replacement. Massachusetts, New Jersey and New York keep disparate impact alive. California and Colorado add explanation and human-review duties without restoring it. Texas codifies an intent standard. A multistate lender cannot run a single national fair-lending program calibrated to the July 2026 federal floor without exposure in several large states.

## What the evidence says about explaining ML credit decisions

### Post-hoc attribution can work, but tool choice and implementation matter

The most relevant empirical work is the FinRegLab study led by Laura Blattner and Jann Spiess of Stanford, published in 2023 [47]. Its design [47]:

- proprietary explainability tools from seven vendors (Arthur, Fiddler, H2O.ai, RelationalAI, SolasAI, Stratyfy and Zest AI), plus open-source tools;
- four credit-card underwriting models, ranging from a logistic regression with 40-plus features to a neural network with several hundred;
- nationwide credit-bureau data from 2009 to 2017; and
- tools judged mainly on fidelity, meaning whether the features a tool flagged actually drove the model's predictions, as well as on consistency and usability.

The findings were qualitative but clear [47][48]:

- some tools, including many but not all SHAP-based ones, reliably identified the features driving predictions, with SHAP implementation and sampling choices contributing to the differences;
- the gap between strong and weak tools was largest for the most complex models;
- no single tool was best across adverse-action, fair-lending and model-risk tasks;
- changing the features flagged by the top tools moved predictions more than changing random or correlated features, while the weaker tools sometimes flagged features whose change moved predictions in unexpected directions; and
- consistency across tools improved substantially once correlated features were grouped into families, such as treating 30-, 60- and 90-day delinquencies as one "delinquency" reason.

Two findings bear directly on adverse-action notices. Recourse-style outputs averaged about eight changes per consumer even for relatively simple models, against a request of preferably no more than four [48]. And the study reports no per-vendor rankings in its published overview. It shows that well-implemented attribution can track model behavior, not that any named product does [47].

Academic work on the "disagreement problem" sharpens the caution. Krishna and co-authors interviewed 25 data scientists [49]:

- 88% almost always use more than one explanation method, and 84% often see them disagree on top features, signs or ordering; and
- in a follow-up, half resolved disagreement ad hoc and 36% had no clear approach; forced to choose, they picked KernelSHAP about two-thirds of the time.

On tabular benchmarks including German Credit, disagreement was substantial and similar or worse for neural networks than for logistic regression. On COMPAS, 14 of 15 method pairs had negative average rank correlation [49]. These are not production credit models, but an adverse-action pipeline built on whichever method a data scientist prefers has no built-in check on accuracy.

### Interpretable models are a credible alternative on at least one credit benchmark

Cynthia Rudin and Joanna Radin argue that post-hoc explanations of black boxes are often shallow, and that high-stakes decisions should use inherently interpretable models [50]. Their evidence from credit is the 2018 FICO Explainable ML Challenge on HELOC data. There, a deep neural network and classical linear methods differed by less than 1% in accuracy, within sampling error. Their interpretable entry matched the best black box and received FICO's Recognition Award [50]. This is one benchmark, not a general proof, and no credit-specific evidence was found on constrained boosting or counterfactual explanations. The Earnest AOD's "interpretable models" language [33] suggests at least one state enforcer has drawn a conclusion similar to Rudin's.

### Tension between specificity and consistency

The evidence points in two directions on the question of reason granularity. The withdrawn 2023 circular pushed toward finer reasons: it said a label like "insufficient projected income" would likely not be specific enough [48]. Appendix C, which remains in force, also rejects choosing the closest generic reason [25]. The FinRegLab evidence favors grouping correlated features into families to get stable, consistent reasons [47]. The Consumer Federation of America argued in December 2025 that notices built from fewer than ten codes are inadequate for models with thousands of inputs. It also argued that Shapley values can identify the proxy inputs driving disparities [51]. No regulator has resolved where the line falls. A defensible approach is to group for stability, then confirm that each group label still says something specific about what the model scored.

## What the evidence says about less discriminatory alternatives

![Bar chart of disparity before and after a less discriminatory alternative search, and counts of successful searches across 18 audits](research/explaining-ml-credit-decisions-fair-lending-rollback/fig3-lda.svg)

*Figure 3. Results of an exact search for less discriminatory alternatives over linear models, from Gillis, Meursault and Ustun [52]. Panel A shows worst-case disparity on the audit set for the FICO HELOC logistic-regression baseline; panel B counts outcomes across all 18 audits. Public benchmark data, not production lending models. Chart by the author.*

### LDAs are common in benchmarks

Gillis, Meursault and Ustun (FAccT 2024; Meursault is at the Philadelphia Fed) built a mixed-integer search over linear classifiers [52]:

- it minimizes an exact disparity measure while keeping false-negative and false-positive rates no worse than the baseline's, their operational definition of business necessity, and either finds an LDA or certifies that no linear LDA exists;
- it was run on FICO HELOC, German credit and Adult data against logistic-regression and random-forest baselines; and
- it found an LDA in all 18 audits, with gains holding on test data in 15 of 18.

In the FICO HELOC logistic-regression case, worst-case disparity fell from 13.9% to 3.3% on the audit set and by 7.8 points on the test set. The alternative's error rates were slightly better than the baseline's (FNR 50.9% vs 52.3%; FPR 8.6% vs 9.6%) [52]. The search was certifiably optimal in 14 of 18 audits, usually within minutes. The limits are real [52]:

- linear models with fixed features and outcomes only;
- sensitivity to the choice of disparity metric, with a risk of "fairwashing";
- small or negative test-set gains where baseline disparity was already small;
- a FICO grouping (thin-file status) that is not a protected class; and
- the authors' own view that a discovered model is evidence for revisiting development, not a model ready to deploy.

Black, Koepke, Kim, Barocas and Hsu (Georgetown Law Journal, 2024) supply the theory. Model multiplicity means many roughly equally accurate models differ in selection rates, so a reasonable LDA search should be part of a defendant's business-justification burden [53]. Their levers include feature sets, hyperparameter tuning with a disparity term, model type and target variable, though large reductions are not guaranteed for very accurate models. FinRegLab's empirical work found that traditional mitigation, such as dropping a few features, cut accuracy with little fairness gain. Automated methods such as joint optimization and adversarial debiasing produced a menu of models with better fairness-accuracy trade-offs [47].

### Upstart shows where the real dispute lies

The Upstart monitorship, run by Relman Colfax under an agreement with NAACP LDF and the Student Borrower Protection Center, is the only public independent fair-lending review of a production ML lender found [54]. The second report (November 2021) found [55]:

- an approval adverse impact ratio for Black applicants below the 0.90 practical-significance threshold;
- no APR standardized mean difference above 0.30; and
- surrogate models predicting race only marginally better than a null model (F1 0.495 and 0.480 vs 0.434), with no single variable a strong proxy, although proxies arising from interactions inside the model could not be ruled out.

The final report (March 2024) said the monitor found what it believed would likely have been a viable LDA. The parties remained at an impasse over how to judge comparable performance, and Upstart enhanced its fair-lending testing [54]. Black et al. add that the search took about two years. The monitor used Upstart's own uncertainty interval as the equivalence threshold, and Upstart disputed that the alternatives preserved accuracy and declined to adopt them [53]. Upstart's own announcement emphasizes its testing enhancements [64]. The lesson is that finding an alternative is easy compared with agreeing on what "equally effective" means. New Jersey's rule, which drops "equally effective" [34], takes a side on exactly this question.

### The legal footing for LDA searches has narrowed

Before 2025, the CFPB treated LDA searches as a supervisory focus, as reported second-hand via FairPlay [56]. It never issued formal guidance or thresholds [47]. Consumer Reports and CFA asked it in 2024 to require LDA searches across the model pipeline [63]. Since July 21, 2026, the CFPB's rule leaves no federal ECOA effects-test basis for an LDA duty. The remaining drivers are Fair Housing Act exposure for mortgage models, state law, private plaintiffs arguing the statute itself supports disparate impact, the *NFHA* outcome, and proxy-based disparate-treatment risk, which relies on the same outcome monitoring.

## What vendors claim, and what independent sources confirm

| Vendor | What the vendor says about itself | What independent sources show |
|---|---|---|
| FICO | Advocates ML constrained by domain expertise to build explainable scorecards; says adverse-action rules require explanations for AI decisions; marketed an xAI Toolkit (2018) producing documentation for regulators [59][60] | Ran the 2018 HELOC challenge; an interpretable entry matched black-box accuracy [50]. No FICO 10T reason-code material found |
| SolasAI | Presents itself as enabling AI with fair-lending compliance, offering LDA search and explainable AI; open-source library with 16 disparity metrics, disclaiming legal advice [61][62] | Participated in FinRegLab study; no per-vendor results published [47]. Co-plaintiff in *NFHA v. CFPB* [8] |
| Zest AI | Claims AI underwriting that raises approvals without added risk and explainable decisions; cites customer approval gains (e.g., 2x, 6x instant approvals); markets a fairness tool [58] | Participated in FinRegLab study; no per-vendor results published [47] |
| FairPlay | Describes itself as an AI enablement company; a FairPlay/NFHA paper claims LDAs can raise Black and Hispanic mortgage approvals 5–13% with no added risk [56] | Raised $10 million (Feb 2025) from investors including a large bank [57]. The 5–13% figure was not independently replicated in the sources found |
| Upstart (lender) | Announced the final monitorship report and its testing enhancements [64] | Monitor found Black-applicant approval disparities and a likely viable LDA that Upstart did not adopt [54][55] |

Independent evidence validates categories of tools, such as well-implemented SHAP-family attribution and automated debiasing, not named products [47]. Quantitative claims of approval lifts without added risk come from the vendors themselves, and the FICO materials found date from 2018–2019.

## Implications for lenders and credit teams

The federal rollback changes why a lender does fairness work, not whether its explanation machinery has to work.

**Treat adverse-action reason accuracy as the hard federal requirement.** Section 1002.9(b)(2) and its commentary require reasons that accurately describe the factors actually scored [24]. The FinRegLab study shows that attribution tools differ in fidelity, especially on complex models [47]. A credit team needs evidence, model by model, that its reason-selection method is faithful: perturbation tests showing flagged features move predictions, cross-method comparisons, and documented handling of correlated features. Comment 9(b)(2)-5's allowance for substantially similar methods is, on this reading, the hook for attribution-based ranking, but only if the attribution is accurate.

**Do not lean on the reason-code library.** Appendix C says the closest listed reason is not enough when the model's real driver is different [25]. Grouping correlated features into reason families improves consistency [47]. Each family label should still be specific enough to tell an applicant what the model weighed.

**Keep two explanation layers distinct.** FCRA key factors explain a bureau score. ECOA reasons explain the creditor's decision. Disclosing the first does not satisfy the second [24][26].

**For business lending, validate before anyone asks.** Larger-business declines can be oral, with reasons only on written request within 60 days [23]. Test reason logic in development. Map when owners' consumer reports trigger §615(a), treating the FTC guarantor view as informal and second-hand [27]. The specificity standard does not drop because the borrower is a business.

**Keep outcome monitoring, for disparate-treatment reasons at least.** The new rule preserves liability for intentional proxies [7], and Husch Blackwell reads it as permitting continued demographic monitoring [6]. Proxy detection needs disparity metrics and surrogate-model tests of the kind used in the Upstart monitorship [55].

**Calibrate LDA work to the footprint, not the federal floor.** Mortgage models still face Fair Housing Act disparate-impact exposure under *Inclusive Communities*, which is an inference given that HUD's rule change is not final. New Jersey requires the covered entity to show no less discriminatory alternative exists in housing finance, under a looser equivalence standard [34]. New York reaffirms state disparate impact [42]. The research suggests LDA searches are cheap and usually productive [52][53]. The expensive part is defining comparable performance in advance, which Upstart shows can take years to dispute [54]. Fixing that definition, the metrics and the search space before development is the step most likely to matter if a state examiner or plaintiff asks.

**Plan for state explanation duties on January 1, 2027.** Colorado requires a 30-day post-adverse explanation of the ADMT's role and an offer of human review. Federal adverse-action notices satisfy its notice duty, but whether they also satisfy the explanation duty is unresolved [38][39]. California's ADMT rules may require access to information about model logic and an opt-out or human appeal, subject to an unresolved GLBA carve-out [37]. A reviewer who cannot understand the output or change the decision does not count as human involvement [37].

**Consider interpretability as a design choice, not only a reporting problem.** The Earnest AOD ties compliant reasons to "interpretable models" [33], and the FICO HELOC benchmark shows interpretable models can match black-box accuracy on at least one credit dataset [50]. Where complexity buys little accuracy, an interpretable model reduces explanation risk and LDA-search cost.

**Do not take model-risk guidance as a ceiling.** SR 26-2 is non-enforceable and tailored, the OCC's credit-scoring exam bulletin is reportedly gone, and generative and agentic AI are excluded [19][20][22]. None of this changes the Regulation B reason-accuracy standard or state requirements, and the Earnest AOD reads in places like the model-risk controls federal guidance has stepped back from.

**Scrutinize vendor claims.** Independent evidence supports categories of tools, not specific products [47]. Under New Jersey's rules, relying on a vendor is not a full defense [34], and Colorado makes developers document limitations for deployers [38]. Ask vendors for fidelity evidence on the lender's own models and for the assumptions behind approval-lift claims.

## Open questions and limitations

- **Citations and withdrawals.** The final rule's page citation (91 FR 21620) is inferred from a PDF header [5]. The Federal Register lists both circulars as withdrawn [2]; NCLC lists only 2022-03 [3]. The 2023 circular's PDF carries a "2023-09" filename, a likely source of confusion.
- **Litigation.** *NFHA v. CFPB* is undecided, and a ruling before January 12, 2027 is unlikely [8]. Vacatur would restore the federal effects test and make §706(e) good-faith reliance relevant [31].
- **Agencies.** No HUD final rule was confirmed [17]. No Federal Reserve exam change was found, and NCUA was not researched. The 2019 alternative-data statement's status is unconfirmed. The Attorney General's preemption determination on state disparate-impact laws was not located [1].
- **States.** Colorado's rules are adopted but not confirmed as filed, and the reach of its ECOA safe harbor is unresolved [40]. California's GLBA interaction is unconfirmed. The NY DFS letter and New Jersey rule text were read through summaries.
- **Business credit.** The FTC guarantor view is a secondary summary of informal staff guidance [27]. No SBA-specific guidance, and no account of how ML small-business lenders generate reason codes, was found.
- **Evidence.** The explanation evidence is from 2023, largely qualitative and without per-vendor results. The LDA benchmarks use public data and linear models [52]. The CFPB's pre-2025 LDA statements are known only through a vendor blog [56]. The §1002.9 text was read on the CFPB's eRegulations site as close paraphrase, not on eCFR [23].
- **CFPB capacity.** Staffing and supervisory capacity at the end of 2026 are unknown [11].

## Sources

1. [Executive Order 14281, Restoring Equality of Opportunity and Meritocracy](https://www.govinfo.gov/content/pkg/FR-2025-04-28/html/2025-07378.htm) — Federal Register (govinfo), April 28, 2025
2. [Interpretive Rules, Policy Statements, and Advisory Opinions; Withdrawal (90 FR 20084)](https://www.govinfo.gov/content/pkg/FR-2025-05-12/html/2025-08286.htm) — CFPB, Federal Register (govinfo), May 12, 2025
3. [The Continued Vitality of 67 Withdrawn CFPB Guidance Documents](https://library.nclc.org/article/continued-vitality-67-withdrawn-cfpb-guidance-documents) — National Consumer Law Center, n.d.
4. [Equal Credit Opportunity Act (Regulation B), FR Doc. 2026-07804, public inspection copy](https://public-inspection.federalregister.gov/2026-07804.pdf) — CFPB, Federal Register, April 22, 2026
5. [Equal Credit Opportunity Act (Regulation B), FR Doc. 2026-07804, published PDF](https://www.govinfo.gov/content/pkg/FR-2026-04-22/pdf/2026-07804.pdf) — govinfo, April 22, 2026
6. [CFPB Finalizes Major Regulation B Overhaul: Disparate Impact Out, Discouragement Narrowed, and SPCPs Restricted](https://www.huschblackwell.com/newsandinsights/cfpb-finalizes-major-regulation-b-overhaul-disparate-impact-out-discouragement-narrowed-and-spcps-restricted) — Husch Blackwell, 2026
7. [CFPB Amends Regulation B, Changing Approach to Fair Lending](https://www.nortonrosefulbright.com/en-us/knowledge/publications/bcb29048/cfpb-amends-regulation-b-changing-approach-to-fair-lending) — Norton Rose Fulbright, 2026
8. [Lawsuit Challenging CFPB's Revised ECOA Rule Moves Forward Under Lengthy Summary Judgment Schedule](https://www.consumerfinancemonitor.com/2026/08/10/lawsuit-challenging-cfpbs-revised-ecoa-rule-moves-forward-under-lengthy-summary-judgment-schedule/) — Ballard Spahr Consumer Finance Monitor, August 10, 2026
9. [NFHA v. CFPB, Amended Complaint](https://nationalfairhousing.org/wp-content/uploads/2026/09/ECF-25-NFHA-v.-CFPB-Amended-Complaint-8.11.26.pdf) — National Fair Housing Alliance, August 11, 2026
10. [Whether the Equal Credit Opportunity Act Creates Disparate-Impact Liability](https://www.justice.gov/olc/media/1445876/dl) — U.S. Department of Justice, Office of Legal Counsel, June 12, 2026
11. [Third District Court Rejects OLC's Interpretation of CFPB Funding Statute](https://www.consumerfinancemonitor.com/2026/09/30/third-district-court-rejects-olcs-interpretation-of-cfpb-funding-statute/) — Ballard Spahr Consumer Finance Monitor, September 30, 2026
12. [CFPB Issues Final Section 1071 Rule on Small Business Lending Data Collection](https://www.mayerbrown.com/en/insights/publications/2026/05/cfpb-issues-final-section-1071-rule-on-small-business-lending-data-collection) — Mayer Brown, May 2026
13. [OCC Bulletin 2025-16, Fair Lending: Removing References to Disparate Impact](https://occ.gov/news-issuances/bulletins/2025/bulletin-2025-16.html) — Office of the Comptroller of the Currency, July 14, 2025
14. [FIL-41-2025, Update to FDIC's Consumer Compliance Examination Manual](https://www.fdic.gov/news/financial-institution-letters/2025/update-fdics-consumer-compliance-examination-manual) — FDIC, August 2025
15. [FHFA Repeals Fair Housing and Fair Lending Rule](https://finsights.cooley.com/fhfa-repeals-fair-housing-and-fair-lending-rule/) — Cooley, 2026
16. [Rescinding Portions of Department of Justice Title VI Regulations (90 FR 57141)](https://www.federalregister.gov/documents/2025/12/10/2025-22448/rescinding-portions-of-department-of-justice-title-vi-regulations-to-conform-more-closely-with-the) — U.S. Department of Justice, Federal Register, December 10, 2025
17. [HUD's Implementation of the Fair Housing Act's Disparate Impact Standard; Amendments to HUD's Title VI Regulations (supplemental proposal)](https://www.federalregister.gov/documents/2026/08/10/2026-16228/huds-implementation-of-the-fair-housing-acts-disparate-impact-standard-amendments-to-huds-title-vi) — HUD, Federal Register, August 10, 2026
18. [HUD proposed rule to remove discriminatory effects standard (91 FR 1475)](https://www.govinfo.gov/content/pkg/FR-2026-01-14/pdf/2026-00590.pdf) — HUD, Federal Register (govinfo), January 14, 2026
19. [SR 26-2, Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm) — Board of Governors of the Federal Reserve System, April 17, 2026
20. [Agencies Issue Revised Model Risk Guidance](https://www.fdic.gov/news/press-releases/2026/agencies-issue-revised-model-risk-guidance) — FDIC, April 17, 2026
21. [OCC Bulletin 2026-13, Model Risk Management: Revised Guidance](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html) — Office of the Comptroller of the Currency, April 2026
22. [Agencies Overhaul Model Risk Management Guidance for Banks: Here's What Changed](https://www.orrick.com/en/Insights/2026/04/Agencies-Overhaul-Model-Risk-Management-Guidance-for-Banks-Heres-What-Changed) — Orrick, April 24, 2026
23. [Regulation B §1002.9, Notifications](https://www.consumerfinance.gov/rules-policy/regulations/1002/9) — CFPB eRegulations, accessed December 2026
24. [Regulation B Supplement I, Comments to §1002.9 (version of July 21, 2026)](https://www.consumerfinance.gov/rules-policy/regulations/1002/2026-07-21/interp-9/) — CFPB eRegulations, July 21, 2026
25. [Regulation B Appendix C, Sample Notification Forms](https://www.consumerfinance.gov/rules-policy/regulations/1002/C) — CFPB eRegulations, accessed December 2026
26. [15 U.S.C. 1681m, Requirements on users of consumer reports](https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap41-subchapIII-sec1681m.htm) — U.S. Code (govinfo), 2024 edition
27. [The FCRA and Commercial Loans](https://compliancealliance.com/?p=36355) — Compliance Alliance, n.d.
28. [Advisory Opinion to Tatelbaum](https://www.ftc.gov/policy/advisory-opinions/advisory-opinion-tatelbaum-06-22-01) — Federal Trade Commission staff, June 22, 2001
29. [CFPB Mandates Additional Specificity in Adverse Action Communications Based on AI or Complex Credit Models](https://www.cooley.com/news/insight/2023/2023-09-25-cfpb-mandates-additional-specificity-in-adverse-action-communications-based-on-ai-or-complex-credit-models) — Cooley, September 25, 2023
30. [CFPB Issues Guidance on Credit Denials by Lenders Using Artificial Intelligence (archived)](https://www.consumerfinance.gov/archive/newsroom/cfpb-issues-guidance-on-credit-denials-by-lenders-using-artificial-intelligence/) — CFPB, September 19, 2023
31. [ECOA's Safe Harbor, or What If the CFPB Is Wrong About Regulation B](https://natlawreview.com/article/ecoas-safe-harbor-or-what-if-cfpb-wrong-regulation-b) — National Law Review, 2026
32. [AG Campbell Announces $2.5 Million Settlement With Student Loan Lender for Unlawful Practices Through AI Use, Other Consumer Protection Violations](https://www.mass.gov/news/ag-campbell-announces-25-million-settlement-with-student-loan-lender-for-unlawful-practices-through-ai-use-other-consumer-protection-violations) — Massachusetts Attorney General, July 10, 2025
33. [Assurance of Discontinuance, In re Earnest Operations LLC](https://www.mass.gov/doc/earnest-aod/download) — Massachusetts Attorney General, July 2025
34. [New Jersey Adopts Disparate Impact Rules Under LAD With Broad Reach Across Housing, Lending, Employment and Other Fields, With Specific Guidance on AI](https://www.consumerfinancialserviceslawmonitor.com/2025/12/new-jersey-adopts-disparate-impact-rules-under-lad-with-broad-reach-across-housing-lending-employment-and-other-fields-with-specific-guidance-on-ai/) — Troutman Pepper Locke, Consumer Financial Services Law Monitor, December 2025
35. [NJ Attorney General Preserves Disparate Impact Theory of Lending](https://www.hklaw.com/en/insights/publications/2026/01/nj-attorney-general-preserves-disparate-impact-theory-of-lending) — Holland & Knight, January 28, 2026
36. [CPPA announcement: OAL approves CCPA regulations on ADMT, risk assessments and cybersecurity audits](https://www.cppa.ca.gov/announcements/2025/20250923.html) — California Privacy Protection Agency, September 23, 2025
37. [CPPA Finalizes Rules on ADMT, Risk Assessments and Cybersecurity Audits Requirements](https://www.whitecase.com/insight-alert/cppa-finalizes-rules-admt-risk-assessments-and-cybersecurity-audits-requirements) — White & Case, 2025
38. [Colorado Repeals and Replaces Its AI Act](https://www.skadden.com/insights/publications/2026/06/colorado-repeals-and-replaces-its-ai-act) — Skadden, June 2026
39. [The New Colorado AI Act: What Financial Institutions Need to Know](https://finsights.cooley.com/the-new-colorado-ai-act-what-financial-institutions-need-to-know/) — Cooley, May 27, 2026
40. [ADMT rulemaking page](https://coag.gov/ai/) — Colorado Attorney General, updated November 21, 2026
41. [Enforcement of Colorado AI Act Delayed Until June 2026](https://www.hunton.com/privacy-and-cybersecurity-law-blog/enforcement-of-colorado-ai-act-delayed-until-june-2026) — Hunton Andrews Kurth, September 19, 2025
42. [Industry Letter: New York State Fair Lending Law](https://www.dfs.ny.gov/industry-guidance/industry-letters/20260422-nys-fair-lending-law) — New York State Department of Financial Services, April 22, 2026
43. [NYDFS Reiterates Companies' Fair Lending Obligations Under State Banking Laws](https://infobytes.orrick.com/2026-05-01/nydfs-reiterates-companies-fair-lending-obligations-under-state-banking-laws/) — Orrick InfoBytes, May 1, 2026
44. [Texas Enacts AI Consumer Protection Law](https://www.insideprivacy.com/artificial-intelligence/texas-enacts-ai-consumer-protection-law/) — Covington & Burling, Inside Privacy, 2025
45. [Attorney General Raoul Leads Coalition Opposing CFPB's Proposed Changes That Weaken Protections Against Discrimination in Credit Markets](https://illinoisattorneygeneral.gov/news/story/attorney-general-raoul-leads-coalition-opposing-cfpbs-proposed-changes-that-weaken-protections-against-discrimination-in-credit-markets) — Illinois Attorney General, December 12, 2025
46. [Attorney General Bonta Opposes Trump Administration's Proposal to End Rules That Prevent Discrimination in Credit](https://oag.ca.gov/news/press-releases/attorney-general-bonta-opposes-trump-administration%E2%80%99s-proposal-end-rules-prevent) — California Attorney General, n.d.
47. [Machine Learning Explainability and Fairness: Findings Overview](https://finreglab.org/wp-content/uploads/2023/07/FRL_ML-FindingsOverview_Final.pdf) — FinRegLab (Blattner and Spiess, Stanford GSB), July 2023
48. [Explainability and Fairness in Machine Learning for Credit Underwriting: Policy Analysis](https://finreglab.org/wp-content/uploads/2023/12/FinRegLab_2023-12-07_Research-Report_Explainability-and-Fairness-in-Machine-Learning-for-Credit-Underwriting_Policy-Analysis.pdf) — FinRegLab, December 7, 2023
49. [The Disagreement Problem in Explainable Machine Learning: A Practitioner's Perspective](https://arxiv.org/html/2202.01602v4) — Krishna, Han, Gu, Wu, Jabbari and Lakkaraju, arXiv, 2022 (revised)
50. [Why Are We Using Black Box Models in AI When We Don't Need To? A Lesson From an Explainable AI Competition](https://hdsr.mitpress.mit.edu/pub/f9kuryi8/release/7) — Rudin and Radin, Harvard Data Science Review, 2019
51. [Comment on CFPB-2025-0039, ECOA (Regulation B) proposed rule](https://consumerfed.org/wp-content/uploads/2025/12/CFA-ECOA-comment-CFPB-2025-0039-RIN-3170-AB54_.pdf) — Consumer Federation of America, December 2025
52. [Operationalizing the Search for Less Discriminatory Alternatives in Fair Lending](https://facctconference.org/static/papers24/facct24-27.pdf) — Gillis, Meursault and Ustun, ACM FAccT, 2024
53. [Less Discriminatory Algorithms](https://www.arxiv.org/pdf/2406.06817) — Black, Koepke, Kim, Barocas and Hsu, Georgetown Law Journal vol. 113 / arXiv, 2024
54. [Final Report of the Upstart Fair Lending Monitorship](https://www.relmanlaw.com/news-upstart-final-report) — Relman Colfax, March 27, 2024
55. [Upstart Monitorship Second Report](https://www.relmanlaw.com/media/news/1182_PUBLIC_Upstart_Monitorship_2nd_Report_FINAL.pdf) — Relman Colfax, November 10, 2021
56. [CFPB's Fair Lending Report: A Call to Action for Less Discriminatory Alternatives](https://fairplay.ai/cfpbs-fair-lending-report-a-call-to-action-for-less-discriminatory-alternatives/) — FairPlay AI, March 21, 2025
57. [JPMorgan Chase, Nyca Invest in AI Testing Firm FairPlay](https://www.americanbanker.com/news/jpmorgan-chase-nyca-invest-in-ai-testing-firm-fairplay) — American Banker, February 28, 2025
58. [Zest AI underwriting product page](https://www.zest.ai/?p=3387) — Zest AI, n.d.
59. [FICO Score Research: Explainable AI for Credit Scoring](https://marketplace.fico.com/blogs/fico-score-research-explainable-ai-credit-scoring) — FICO, January 31, 2019
60. [How to Make Artificial Intelligence Explainable](https://marketplace.fico.com/blogs/how-make-artificial-intelligence-explainable) — FICO, September 13, 2018
61. [SolasAI sponsor profile](https://consumerbankers.com/sponsor/solasai/) — Consumer Bankers Association, n.d.
62. [solas-ai-disparity (open-source library)](https://github.com/SolasAI/solas-ai-disparity) — SolasAI, GitHub, n.d.
63. [Consumer Groups Call on CFPB to Protect Consumers From Discriminatory Algorithms Used by Banks and Other Financial Institutions](https://consumerfed.org/news/press-releases/consumer-groups-call-on-cfpb-to-protect-consumers-from-discriminatory-algorithms-used-by-banks-and-other-financial-institutions-to-make-credit-decisions/) — Consumer Federation of America and Consumer Reports, June 2024
64. [LDF, SBPC and Upstart Announce Final Monitorship Report on AI and Fair Lending](https://www.upstart.com/news/pr/ldf-sbpc-and-upstart-announce-final-monitorship-report-on-ai-and-fair-lending) — Upstart, March 2024
