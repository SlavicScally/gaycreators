import type { LawKey } from "./law";
import type { MARKS } from "./marks";

type Section = [caption: string, text: string, laws?: LawKey[]];
type Document = { slug: string; title: string; short: string; seo: string; articles: [title: string, sections: Section[]][] };

/** День и место подписания, одни на все документы, со слов учредителей. Меняешь текст — документы подписывают заново, здесь ставят новую дату */
export const EFFECTIVE = "2027-01-02";
export const SIGNED_IN = "Austin, Texas";
export const EFFECTIVE_LONG = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(EFFECTIVE));
/** Кто подписал: устав — три учредителя, политики — председатель в пределах своих полномочий (раздел 4.3 устава) */
export const signers = (slug: string): [office: string, mark: keyof typeof MARKS][] => {
  const chair: [string, keyof typeof MARKS] = ["Chair of the Governing Council", "chair"];
  return slug === "bylaws" ? [chair, ["Secretary", "secretary"], ["Trustee", "trustee"]] : [chair];
};

// Документы Объединения существуют только на английском. Номера статей и разделов ставит страница documents/[slug].
// slug попадает в адрес: после публикации не менять. Порядок тот же, что в словарях, в docs.about
export const DOCUMENTS: Document[] = [
  {
    slug: "bylaws",
    title: "Articles of Association and Bylaws",
    short: "Bylaws",
    seo: "Articles of Association and Bylaws of Gay Creator Network, a Texas unincorporated nonprofit association: purposes, advocacy and lobbying, powers, membership.",
    articles: [
      ["Name, Status and Duration", [
        ["Name and Form", "The name of the organization is Gay Creator Network (the “Association” or “GCN”). The Association is an unincorporated nonprofit association under Chapter 252 of the Texas Business Organizations Code, formed by three or more members joined by mutual consent for a common, nonprofit purpose.", ["una", "unaDefinition"]],
        ["Separate Legal Entity", "The Association is a legal entity separate from its members. It acts, holds property, and sues and defends in its own name.", ["unaEntity", "unaSue"]],
        ["Duration", "The Association exists in perpetuity until dissolved under these Bylaws. The Council shall keep the number of members at three or more.", ["unaDefinition"]],
        ["Notices", "The official website is gaycreators.org. Official correspondence shall be sent to legal@gaycreators.org. The Association gives its notices by email or messenger."],
        ["Effect", "These Articles of Association and Bylaws (the “Bylaws”) take effect when signed by the three founders (the “Founders”). They replace every earlier version, bind every member and authorized person, and control over any other document of the Association. Lawful acts done under an earlier version remain valid."],
      ]],
      ["Purposes", [
        ["Human Rights and the Rights of Creators", "The rights of creators are human rights. The Association defends human rights and protects the rights of creators of lawful adult content, including authorship, image, privacy, freedom of expression, the right to work and equality before the law. It promotes creativity and the arts.", ["udhr", "iccprEquality", "firstAmendment"]],
        ["Representation", "The Association represents the interests of creators before courts, public authorities, international organizations, platforms and the public.", ["unaMembers"]],
        ["Equal Application of the Law", "The Association seeks the prompt and equal application of existing legal protections to creators in every country, including by platforms and financial institutions, and the adoption of fair laws where protection is lacking.", ["udhrWork", "iccprEquality"]],
        ["Advocacy and Lobbying", "The Association advocates and lobbies for laws, regulations and policies that protect creators, in the United States, in other countries and before international organizations. It does so openly and only by lawful means, and registers and reports its lobbying wherever the law requires.", ["firstAmendment", "texasPetition", "usLobbying", "texasLobbying"]],
        ["Combating Crime and Assisting Victims", "The Association combats crime, including organized and transnational crime, and assists its victims. It gathers and preserves evidence by lawful means, reports crimes to law enforcement, and informs international organizations. It explains to victims their rights, helps them prepare reports and complaints, and helps them seek protection, restitution and compensation.", ["untoc", "cyberUn", "usRicoSuit", "victimsUn", "untocVictims", "texasVictims"]],
        ["Democracy and Civil Society", "The Association promotes democracy, the rule of law and public participation in lawmaking. It strengthens civil society, defends freedom of association, and cooperates with other nonprofit organizations.", ["udhrDemocracy", "iccprDemocracy", "iccprAssociation", "defenders"]],
        ["Nonprofit Operation", "The Association operates exclusively for nonprofit purposes. No part of its net earnings shall inure to the benefit of any Founder, member or other private person, except as reasonable payment for services actually rendered and reimbursement of documented expenses."],
      ]],
      ["Powers", [
        ["General Powers", "The Association may take any lawful action that advances its purposes and has every power that the law allows to an unincorporated nonprofit association."],
        ["Specific Powers", "These powers include bringing and defending claims through licensed attorneys where the law requires, asserting claims on behalf of members as permitted by law, acting as an authorized agent, entering into contracts, owning property, raising funds, publishing, reporting crimes, petitioning any authority, submitting information to international organizations, and joining with other organizations.", ["unaMembers", "unaProperty", "texasPetition"]],
        ["Limits", "The Association does not act as a corporation, does not engage in unlawful activity, does not support or oppose candidates for public office and makes no election contributions. No person has authority to commit an unlawful act on behalf of the Association."],
      ]],
      ["Governing Council", [
        ["Council", "The Governing Council (the “Council”) leads the Association, sets its strategy and manages its affairs. It consists of the three Founders (each, a “Council Member”). All voting power in the Association belongs exclusively to the Council Members, each of whom has one vote."],
        ["Offices", "The offices of the Council are Chair of the Governing Council (the “Chair”), Secretary and Trustee. Each Council Member holds one office. The Council may create other offices and delegate duties to them."],
        ["Chair", "The Chair leads the work of the Council, represents the Association, and oversees the carrying out of the Council’s decisions. The Chair adopts policies, orders and forms on all matters that these Bylaws do not reserve to the Council. The address of the Chair is chair@gaycreators.org."],
        ["Secretary", "The Secretary keeps the Council’s decisions and the membership roll and sends the notices required by these Bylaws."],
        ["Trustee", "The Trustee safeguards the property of the Association and keeps a simple record of its income and expenses."],
        ["Elections", "Every five years the Council elects the Chair, the Secretary and the Trustee from among the Council Members. They may be reelected without limit, hold office until their successors are elected, and may exchange offices at any time by decision of the Council."],
        ["Succession", "A Council Member serves until death, resignation or removal. Removal requires the unanimous vote of the other Council Members. The remaining Council Members shall promptly appoint a successor, who has all the rights of a Founder. A vacancy does not affect the existence of the Association. If no Council Member remains in office, the members shall promptly elect a new Council, notwithstanding any other provision of these Bylaws."],
        ["Authority and Decisions", "The Council has full authority over the Association and acts by a majority of the Council Members in office, unless these Bylaws provide otherwise. A Council Member with a conflict of interest does not vote on the matter, and a majority of the other Council Members decides it."],
        ["Online Governance", "The Council may work entirely online. Council Members may discuss, vote and sign by any email or messenger they choose. No meetings, minutes or formal reports are required. A saved message showing the decision is a sufficient record.", ["esign"]],
        ["Interpretation", "The Council interprets these Bylaws and all policies of the Association. Its good-faith interpretation is final to the fullest extent permitted by law.", ["barrash"]],
        ["Authority to Bind", "Only the Chair or a person authorized in writing by the Council may act or speak on behalf of the Association. A statement or act of any other person is not a statement or act of the Association."],
      ]],
      ["Membership", [
        ["Admission", "Membership is a privilege, not a right. The Chair may admit or decline any applicant aged 18 or older in the Chair’s sole discretion, for any lawful reason, and is not required to state the reasons.", ["dale"]],
        ["Shared Purposes, Values and Methods", "Membership is open only to persons who share the purposes, values and vision of the Association, its legal position as stated in its Declaration published on the official website, and the lawful methods by which it pursues its purposes. Each applicant shall confirm this in the application. Each Candidate and member shall uphold these principles for as long as that status lasts. The Association admits no person who rejects them, and a member who ceases to share them shall resign.", ["dale", "iccprAssociation"]],
        ["Nondisclosure Agreement", "The Nondisclosure Agreement of the Association is mandatory for every applicant, Candidate, member, Council Member and other person given access to confidential information. No person is admitted without accepting it, and its obligations have no time limit or, where the law does not permit this, last for the longest period permitted by law.", ["zep"]],
        ["Status and Roles", "A person’s status in the Association is that of a member or of a Candidate. There is one class of members. Within either status a person takes part as a creator of adult content or as a manager of creators, and these roles are not separate classes of membership. A member who creates adult content is a “Creator Member”, and a member who is the manager of a Creator Member is a “Manager Member”. A manager may be admitted as a member only at the invitation of the Creator Member for whom the manager works."],
        ["Manager Members", "The membership of a Manager Member depends on the membership of the inviting Creator Member. If that Creator Member resigns, is expelled, is transferred to candidate status or ceases to be a member for any other reason, the Manager Member automatically becomes a Candidate on the same day, and the procedure in the Article on Discipline and Termination does not apply. The Chair may readmit that person as a member at the invitation of a Creator Member for whom the person works."],
        ["Candidates", "A candidate for membership (a “Candidate”) is an applicant awaiting a decision on admission or a former member transferred to candidate status by the Chair or under the Section on Manager Members. Creators and managers may be Candidates, and a manager may be a Candidate without being invited by, or working for, a Creator Member. Candidate status has no time limit. A Candidate is not a member and has none of the rights of a member, but is bound by the duties of confidentiality, respect, accuracy and adherence to the purposes, values and methods of the Association that apply to members. The Chair may admit or decline a Candidate at any time, and a Candidate may withdraw at any time."],
        ["Equality of Members", "Members are equal among themselves. Each has the same rights and duties, regardless of orientation, gender, citizenship, income or audience. The roles of members and the offices and powers of the Council do not affect this equality."],
        ["Rights of Members", "Each member may submit proposals, inspect the books and records of account as provided by law, report violations to the Compliance Officer, write to the Chair at chair@gaycreators.org, and resign at any time. Members have priority over other persons in receiving help and consultations from the Association.", ["unaRecords"]],
        ["Participation of Members", "Strategy and governance belong to the Council, and members other than Council Members do not vote. Members take part in the development of policy by submitting proposals, which the Council shall consider. The Council decides whether to adopt them.", ["unaDefinition"]],
        ["Duties of Members", "Each member shall uphold the purposes, values, legal position and methods of the Association, give accurate information, keep the affairs of the Association confidential, treat others with respect, follow the decisions of the Council and the Chair, and publish only lawful content made with consenting adults."],
        ["Disclosure of Hostile Interests", "An applicant, Candidate or member shall tell the Association, in the application or as soon as the circumstance arises, if that person acts for, or is paid by, an organized or transnational criminal group, a criminal, terrorist or extremist, or anyone engaged in piracy, extortion, fraud, the exposure of identities or other unlawful acts against creators, or seeks access to the Association in order to pass its confidential information to others. Concealment is a ground for refusal or expulsion. This Section does not require anyone to disclose a communication with a public authority or an attorney."],
        ["No Provocation", "No member or Candidate shall commit, propose or encourage a crime, threat, act of violence, unauthorized access to a computer or harassment in the name of the Association or through its channels. Such conduct is the personal act of the person responsible, is not authorized by the Association and does not express its position. The Association may remove such a message, preserve it as evidence and report it to the competent authorities."],
        ["Dues and Content", "No dues are mandatory. Membership does not transfer to the Association any right in a member’s content and gives a member no interest in the property of the Association."],
        ["Copyright Agent", "With a member’s consent, the Association may act as that member’s authorized agent and send notices of claimed infringement concerning that member’s content. Membership alone does not create this authority.", ["dmca"]],
        ["Resignation", "A member may resign at any time by written notice to members@gaycreators.org. The duty of confidentiality survives the end of membership."],
      ]],
      ["Discipline and Termination", [
        ["Measures", "The Chair may warn, restrict or suspend a member, transfer a member to candidate status, or expel a member when, in the Chair’s good-faith judgment, this serves the interests of the Association. This Article does not apply to Council Members, who may be removed only as provided in the Article on the Governing Council."],
        ["Grounds", "Grounds include a violation of these Bylaws or any policy; rejection of, or conduct contrary to, the purposes, values, legal position or methods of the Association; false or incomplete information; disclosure of confidential information; unlawful conduct; harassment, hostility or disruption; conduct that harms the reputation, security, unity or purposes of the Association; an undisclosed conflict of interest; prolonged inactivity; and loss of the Chair’s confidence. This list is not exclusive."],
        ["Procedure", "The member shall receive written notice of the grounds and seven (7) days to respond. The Chair may suspend access immediately and consider the response afterward.", ["barrash"]],
        ["Review", "Any decision of the Chair on admission, candidate status or discipline may be appealed by the person concerned within fourteen (14) days by writing to compliance@gaycreators.org. The Compliance Officer decides the appeal and may uphold, change or reverse the decision. The decision on appeal is final to the fullest extent permitted by law.", ["barrash"]],
      ]],
      ["Confidentiality, Pseudonyms and Records", [
        ["Confidential Affairs", "The identities of Founders, members and persons who seek help from the Association, and the deliberations, votes and internal documents of the Association, are confidential. The Association discloses only what the law requires.", ["naacp", "bates", "afp"]],
        ["Pseudonyms", "Founders and authorized persons may act and sign under pseudonyms. A pseudonym adopted with the intent to sign is that person’s signature, and electronic signatures and records have the same effect as those on paper.", ["mcintyre", "esign"]],
        ["Identity Register", "The identity of each person who manages the Association under a pseudonym shall be recorded in a closed register. The register and the membership roll are known only to the Chair, the Secretary and the Trustee. Where the law requires a legal name, it is provided only to the recipient entitled to receive it. A pseudonym shall not be used to mislead a court, a public authority or a financial institution."],
        ["Books of Account", "Members may inspect and copy the books and records of account as provided by law, under reasonable conditions that protect the identities of others.", ["unaRecords"]],
        ["Preservation of Records", "Records relevant to a pending or expected investigation or court proceeding shall not be altered or deleted, whatever any policy of the Association provides."],
      ]],
      ["Compliance", [
        ["Compliance Officer", "The Chair appoints a Compliance Officer, who oversees compliance with the law, these Bylaws and the policies of the Association. A Council Member may serve as Compliance Officer."],
        ["Reports", "Any person, whether or not a member, may report a violation by a member, a partner, an authorized person or a Council Member to compliance@gaycreators.org. A report may be made anonymously."],
        ["Review", "Except for appeals under the Article on Discipline and Termination, which the Compliance Officer decides, the Compliance Officer reviews each report, may request explanations, and refers findings to the Council for decision. No person may review a report about that person’s own conduct; the Council Members not concerned shall handle it."],
        ["Confidentiality and Non-Retaliation", "The identity of a person who makes a report is kept confidential and disclosed only as required by law. Retaliation against a person who reports in good faith is prohibited."],
        ["Protected Rights", "Nothing in these Bylaws prevents any person from reporting a crime, communicating with a public authority or an attorney, or giving testimony.", ["usRetaliation"]],
      ]],
      ["Liability and Indemnification", [
        ["Limited Liability", "No person is liable for the obligations of the Association merely because that person is a member or takes part in its management.", ["unaEntity"]],
        ["Council Members", "To the fullest extent permitted by law, Council Members are not liable to the Association or its members for decisions made in good faith."],
        ["Indemnification", "To the extent permitted by law and its available funds, the Association may indemnify any Council Member or authorized person against claims and expenses arising from good-faith service to the Association."],
      ]],
      ["General Provisions", [
        ["Amendment", "The Council may amend these Bylaws at any time by a vote of at least two of its three members. Amendments take effect when adopted, unless stated otherwise."],
        ["Internal Remedies", "To the extent permitted by law, a member shall use the review procedure in these Bylaws before bringing a claim about the internal affairs of the Association."],
        ["Dissolution", "The Council may dissolve the Association by unanimous vote, and its affairs shall be wound up as required by law. After liabilities are paid or provided for, the remaining property shall be transferred to a nonprofit organization with similar purposes. If the Association has been inactive for three years, its property may be transferred under the same rule. Inactivity alone does not dissolve the Association.", ["unaInactive"]],
        ["Governing Law; Severability", "These Bylaws are governed by the laws of the State of Texas, and disputes shall be heard by the courts of Texas. If any provision is held invalid, the remaining provisions continue in effect."],
      ]],
    ],
  },
  {
    slug: "confidentiality",
    title: "Confidentiality and Pseudonym Policy",
    short: "Confidentiality",
    seo: "How Gay Creator Network protects the names of its founders and members: pseudonyms, a closed identity register, disclosure requests and breach response.",
    articles: [
      ["Principles", [
        ["Confidential Information", "The identities of Founders and members are confidential. The Association does not publish them and does not confirm or deny that any particular person is a member."],
        ["Persons Who Seek Help", "The identity of a victim of crime or any other person who asks the Association for help is confidential, and so are the materials that person provides. The Association gives them to others only with that person’s consent or when the law requires it. Service providers are used only as described in the Privacy Policy.", ["victimsUn"]],
        ["Constitutional Basis", "This Policy rests on the freedom of association and the right to speak anonymously, both protected by the First Amendment to the Constitution of the United States.", ["naacp", "bates", "afp", "mcintyre"]],
        ["Data Minimization", "The Association does not require members to provide a legal name or a copy of an identity document. Creators are verified through their pages and verified accounts."],
      ]],
      ["Pseudonyms", [
        ["Choice and Change", "Each person chooses a pseudonym for use in the Association and may change it. No two Council Members may use the same pseudonym."],
        ["Prohibited Pseudonyms", "No person may use the name of another real person or a pseudonym that falsely claims an office or status."],
      ]],
      ["Identity Register", [
        ["Contents", "The Identity Register (the “Register”) covers only persons authorized to manage the Association. Each entry contains the person’s pseudonym, legal name, current address, telephone number, role and term of authority. Other members are not listed.", ["unaManagers"]],
        ["Storage", "The Register shall be encrypted and stored separately from all other records. It shall not be sent or stored without encryption."],
        ["Access", "Only the Chair, the Secretary and the Trustee have access to the Register and to the membership roll."],
        ["Retention", "An entry shall be deleted three years after the person’s authority ends, unless the law requires longer retention."],
      ]],
      ["Requests for Disclosure", [
        ["When Disclosure Is Permitted", "The Association discloses identity information only with the consent of the person concerned or when required by law or by the decision of a competent authority. Without that person’s consent, it does not provide such information to private persons, platforms or the press."],
        ["Review and Objection", "The Council shall verify the requester’s authority, the legal basis and the scope of each request, and shall object to any request that is excessive or unlawful.", ["naacp", "afp"]],
        ["Minimum Disclosure", "In response to a lawful request, the Association shall provide only what is mandatory, within the time set by law, and shall ask that it be kept confidential."],
        ["Requests of the Attorney General of Texas", "On request, the Association shall provide the Attorney General of Texas with the names, current addresses and telephone numbers of its managers and agents no later than the tenth day after the date of the request.", ["unaManagers"]],
        ["Notice to the Person Concerned", "The Association shall notify the person concerned before responding, unless the law prohibits such notice. The notice shall not delay the response beyond the time set by law."],
        ["Foreign Requests", "Requests from foreign authorities are handled under the laws of the United States and applicable international treaties. All requests shall be sent to legal@gaycreators.org."],
      ]],
      ["Duties of Members", [
        ["Nondisclosure", "No member shall reveal who belongs to the Association or share its messages, screenshots or contacts with outsiders. The Nondisclosure Agreement applies to every member, Candidate and applicant without a time limit."],
        ["Consequences", "A breach of this Article is grounds for expulsion under the Bylaws. The person harmed and the Association may seek damages."],
        ["Protected Reports", "Nothing in this Policy prevents any person from reporting a crime, communicating with a public authority or an attorney, or giving testimony.", ["usRetaliation"]],
      ]],
      ["Security Incidents", [
        ["Response", "On learning of an incident, the Council shall promptly close the affected access and determine what was exposed."],
        ["Notification", "The Association shall notify affected persons without undue delay and the competent authorities within the time required by law.", ["texasBreach"]],
      ]],
    ],
  },
  {
    slug: "nda",
    title: "Nondisclosure Agreement",
    short: "NDA",
    seo: "Mandatory nondisclosure agreement of Gay Creator Network: no time limit, worldwide effect, protection of members, victims and evidence, remedies for breach.",
    articles: [
      ["Purpose and Acceptance", [
        ["Why This Agreement Is Strict", "Gay Creator Network (the “Association”) is a nonprofit association that defends human rights, combats cybercrime, works with victims of crime and supports democracy and civil society. A single disclosed name, message or document may endanger a person’s life, safety, family or work, expose a victim again, or destroy evidence. Strict confidentiality is therefore a condition of this work.", ["defenders", "victimsUn", "naacp"]],
        ["Who Is Bound", "This Nondisclosure Agreement (the “Agreement”) is mandatory for every applicant, Candidate, member, Council Member, officer, volunteer, contractor, adviser and partner who receives Confidential Information (each, a “Bound Person”). There are no exceptions for office, seniority or length of membership."],
        ["Acceptance", "No person is admitted to the Association or given access to its communications without accepting this Agreement. A person accepts it by signing it, by sending an application that refers to it, or by confirming acceptance in an electronic message. Acceptance under a pseudonym binds the person who uses that pseudonym.", ["esign"]],
        ["Mutual Promises", "In return for the Bound Person’s promises, the Association provides access to Confidential Information and undertakes to protect the Bound Person’s own identity and information with the same strictness."],
      ]],
      ["Confidential Information", [
        ["Definition", "“Confidential Information” means all nonpublic information about the Association, its work and the people connected with it, in any form, whether or not marked confidential and whether received before or after acceptance of this Agreement.", ["tripsSecrets"]],
        ["People", "It includes the identity, pseudonym, appearance, voice, contacts, accounts, location, orientation, health, work and family of every Founder, member, Candidate, applicant, partner and person who seeks help, and the fact that a person is or is not connected with the Association.", ["udhrPrivacy", "iccprPrivacy", "echrPrivacy", "gdprSpecial"]],
        ["Victims and Evidence", "It includes every request for help, statement, recording, document and item of evidence, and everything that could identify a victim, a witness or a source.", ["victimsUn"]],
        ["Operations", "It includes investigations, reports, legal strategy, methods, security measures, negotiations, finances, internal documents, decisions, votes and plans."],
        ["Communications", "It includes all chats, messages, calls, recordings, screenshots, lists of participants and links, and the existence and location of closed channels."],
        ["What Is Not Confidential", "Confidential Information does not include the Bound Person’s own identity, content and life story, or information that became public lawfully and without a breach of this Agreement. A leak, a rumor or an unlawful publication does not make information public."],
      ]],
      ["Obligations", [
        ["Absolute Nondisclosure", "A Bound Person shall not disclose, publish, confirm, deny, hint at, sell, transfer or discuss Confidential Information with any outsider, including family, friends, partners, employers, platforms, researchers and the press, without the prior written consent of the Chair and of each person whom the information identifies."],
        ["No Copying or Recording", "A Bound Person shall not copy, forward, photograph, record or take screenshots of Confidential Information, or enter it into any outside service, except as the Association’s work requires and the Chair permits. A person may preserve evidence of a violation in order to make a disclosure protected by this Agreement."],
        ["Artificial Intelligence Services", "A Bound Person may enter Confidential Information into artificial intelligence services operated by companies based in the United States without separate permission, in proportion to the task: only what the task reasonably requires, and without names and personal details that it does not need. Such proportionate use is not a breach of this Agreement. Other artificial intelligence services may be used only with the permission of the Chair."],
        ["No Identification", "A Bound Person shall not attempt to learn or establish the real identity of any person who uses a pseudonym, or help anyone else do so."],
        ["Security", "A Bound Person shall protect Confidential Information with care, keep accounts and devices secure, and report any loss, leak or suspected leak to compliance@gaycreators.org immediately and no later than twenty-four (24) hours after discovery."],
        ["Demands from Third Parties", "A Bound Person who receives a subpoena, order or other demand for Confidential Information shall notify legal@gaycreators.org promptly and before responding, unless the law prohibits notice, and shall disclose only what the law requires."],
        ["Return and Destruction", "When access ends, or at any time on request, the Bound Person shall within seven (7) days return or permanently delete all Confidential Information and confirm this in writing. Material that the law requires a person to preserve, or that is evidence for a protected disclosure, may be retained for that purpose only."],
      ]],
      ["Duration and Territory", [
        ["Perpetual Duration", "The obligations in this Agreement have no time limit wherever the law permits. They last for the lifetime of the Bound Person and for as long as the information remains confidential.", ["zep"]],
        ["Jurisdictions That Limit Duration", "If the mandatory law of a jurisdiction does not permit a perpetual obligation, the obligation lasts there for the longest period that law permits, counted from the latest date the law allows. If that law permits renewal, the Bound Person shall renew the obligation on request. A limit in one jurisdiction does not shorten the obligation in any other."],
        ["Survival", "The obligations survive the rejection or withdrawal of an application, transfer to candidate status, resignation, expulsion, the end of any cooperation and the dissolution of the Association."],
        ["Worldwide Effect", "The obligations apply in every country and on every platform, regardless of the citizenship or location of the Bound Person.", ["zep"]],
        ["Maximum Protection", "If a court finds any duration, scope or remedy excessive, it shall be reduced only as far as the law requires and shall otherwise apply for the longest time and in the broadest scope permitted by law."],
      ]],
      ["Breach and Remedies", [
        ["Expulsion", "Any breach is a serious violation. The Chair may suspend access immediately and expel the Bound Person under the Bylaws. An appeal to the Compliance Officer does not restore access while it is pending."],
        ["Injunction", "A breach may cause irreparable harm for which money is not sufficient. The Association and any person harmed may seek an immediate court order to stop or prevent disclosure and to remove published information, in any court with jurisdiction and, to the extent permitted by law, without posting a bond.", ["texasSecrets", "usSecrets"]],
        ["Liquidated Damages", "For each breach that discloses Confidential Information about people, victims, evidence or communications, the Bound Person shall pay the Association liquidated damages of one hundred fifty thousand United States dollars (US $150,000). The harm to the Association’s security, its work and the trust placed in it is difficult to estimate, and the parties agree that this amount is a reasonable forecast of just compensation and not a penalty. They take into account that federal law sets the same amount for the disclosure of an intimate image without consent. One act of disclosure is one breach, however many people receive the information.", ["atrium", "usIntimateSuit"]],
        ["Exclusive Right of the Association", "Only the Association may claim liquidated damages. The Chair decides in the Chair’s sole discretion whether to claim them, in full or in part, or to waive them, and a decision not to claim them in one case creates no right in another. No member or other person may claim them or require the Association to do so. The amount recovered is used only for the nonprofit purposes of the Association. This Section does not limit the claims that a person harmed has under the law for that person’s own losses."],
        ["Other Damages and Costs", "Liquidated damages take the place of the Association’s actual damages for the same breach. For any other breach, or if liquidated damages are held unenforceable, the Bound Person shall compensate all actual losses caused by the breach and surrender any profit gained from it. In every case the Bound Person shall pay reasonable attorney’s fees and costs as permitted by law. Where the information is a trade secret and the misappropriation is willful and malicious, the law also allows exemplary damages.", ["texasFees", "texasSecrets", "usSecrets"]],
        ["Rights of Persons Harmed", "Every person whose identity or information this Agreement protects is an intended beneficiary and may enforce it directly, except for the right to liquidated damages, under a pseudonym where the court permits."],
        ["Criminal Liability", "Disclosure may also be a crime, including publication of a home address or telephone number with intent to cause harm and disclosure of intimate material without consent. The Association reports such crimes to the competent authorities.", ["texasDoxing", "texasIntimate"]],
      ]],
      ["Disclosures Protected by Law", [
        ["Authorities and Attorneys", "This Agreement does not prevent any person from reporting a crime or other violation of law, communicating with a public authority, consulting an attorney or physician, giving testimony or exercising any right that the law does not allow to be waived. No notice to the Association and no consent is required.", ["usRetaliation"]],
        ["Mandatory Statutory Exceptions", "This Agreement does not apply to disclosures that Section 129C.002 of the Texas Civil Practice and Remedies Code and the federal Speak Out Act protect.", ["texasSilence", "speakOut"]],
        ["Trade Secret Immunity", "Under 18 U.S.C. § 1833(b), an individual is not liable under trade secret law for disclosing a trade secret in confidence to a government official or an attorney solely to report or investigate a suspected violation of law, or in a document filed under seal in a legal proceeding.", ["usImmunity"]],
      ]],
      ["General Provisions", [
        ["Governing Law and Courts", "This Agreement is governed by the laws of the State of Texas and the United States of America. Disputes are heard by the state and federal courts in Texas, except that an injunction may be sought in any country where disclosure occurs or is threatened."],
        ["Relationship to Other Documents", "This Agreement supplements the Bylaws and the Confidentiality and Pseudonym Policy. If they differ, the provision that protects Confidential Information more strictly applies, subject to the Article on Disclosures Protected by Law."],
        ["No Waiver", "Failure to act on one breach does not waive any right. Only the Chair may release a person from this Agreement, in writing, and no release may affect the protection of another person’s identity without that person’s consent."],
        ["Severability", "If any provision is held invalid, the remaining provisions continue in full effect."],
      ]],
    ],
  },
  {
    slug: "finance",
    title: "Financial Accountability and Conflict of Interest Policy",
    short: "Finance",
    seo: "How Gay Creator Network keeps books and records, accepts donations, approves expenditures and prevents conflicts of interest under Texas law.",
    articles: [
      ["Principles", [
        ["Use of Funds", "The Association’s funds and property shall be used only for the purposes stated in the Bylaws, including the protection of creators, the combating of crime and assistance to victims."],
        ["No Distribution of Profits", "The Association shall not distribute profits. The Council may approve reimbursement of documented expenses and reasonable payment for services actually rendered."],
        ["No Loans", "The Association shall not make loans to Council Members, their family members or their business partners."],
      ]],
      ["Books and Records", [
        ["Required Records", "The Association shall keep correct and complete books and records of account. A simple electronic table is sufficient, showing the date, amount, source or recipient and purpose of each transaction. The fiscal year is the calendar year.", ["unaRecords"]],
        ["Retention", "Books and records shall be kept for at least three years after the end of each fiscal year.", ["unaRecords"]],
        ["Inspection by Members", "A member may inspect and copy the books and records on request to members@gaycreators.org. Access shall be given within a reasonable time and under conditions that protect the identities of others.", ["unaRecords"]],
        ["Protection of Names", "Individuals are identified in the books by pseudonym or code. The key is kept separately and disclosed only under the Confidentiality and Pseudonym Policy."],
        ["Inspection by the Attorney General", "The Attorney General of Texas may inspect, examine and copy the books, records and other documents of the Association as provided by law.", ["unaRecords"]],
        ["No Other Reports", "The Association prepares no other financial reports unless the law requires them."],
        ["Tax Filings", "The Trustee ensures that the Association files on time every tax return and notice that the law requires."],
      ]],
      ["Donations", [
        ["Voluntary Support", "Donations are voluntary and give the donor no privilege and no influence over the Association’s decisions."],
        ["Donations in Monero", "The Association accepts donations in the cryptocurrency Monero (XMR) to protect the safety of donors and to avoid collecting their personal data. The donor is not asked for a name, address or contact details. The only valid wallet address is the one published on gaycreators.org."],
        ["Records of Donations", "Each donation is recorded by date, amount and value in U.S. dollars on the day it is received. The Trustee safeguards access to the wallet.", ["unaRecords"]],
        ["Refusal and Return", "The Association shall not accept funds that the law, including the sanctions laws of the United States, prohibits it from accepting or that it has reason to believe come from a crime. Such funds shall be returned where lawful and possible. A donation is not refused merely because the donor is anonymous."],
        ["Tax Statements", "The Association shall not state that a donation is tax-deductible unless the donor is legally entitled to the deduction."],
      ]],
      ["Expenditures", [
        ["Approval", "The Council approves expenditures by email or messenger. The Trustee may make routine payments within limits set by the Council."],
        ["Contracts", "Contracts are made in the name of the Association and may be concluded electronically."],
      ]],
      ["Security of Funds and Accounts", [
        ["Two-Person Confirmation", "A change of the published wallet address, or of control over the domain, the website, the email service or an official channel of the Association, requires confirmation by at least two Council Members. Each confirmation shall be given through a channel other than the one in which the change was requested."],
        ["Unconfirmed Requests", "No one shall act on a message requesting such a change, or requesting a password, access code or transfer of funds, until it is confirmed in this way, whoever appears to have sent it."],
      ]],
      ["Conflicts of Interest", [
        ["Definition", "A conflict of interest exists when a decision may personally benefit a Council Member or that person’s family member, partner or business."],
        ["Disclosure", "A Council Member shall disclose any conflict to the other Council Members by message before the matter is decided."],
        ["Voting", "An interested Council Member shall not vote. A majority of the other Council Members may approve the transaction only if it is fair and beneficial to the Association. A transaction in which all Council Members are interested is prohibited."],
        ["Undisclosed Conflicts", "If a conflict was concealed, the Council may rescind the decision, recover the benefit and begin removal of the Council Member."],
      ]],
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    short: "Privacy Policy",
    seo: "Gay Creator Network does not ask applicants for real names: a nickname is enough. What little data we receive, who processes it and how to delete it.",
    articles: [
      ["Principles", [
        ["Minimum Data", "Gay Creator Network, an unincorporated nonprofit association in Texas, United States of America, asks only for what it cannot do without. A nickname is enough."],
        ["What We Do Not Ask For", "The application does not ask for your real name, home address, telephone number, date of birth or identity documents. Please do not send them to us."],
        ["No Accounts and No Database", "The website gaycreators.org (the “Site”) has no user accounts and no database. What you type into a form stays in your browser until you send it yourself by Telegram or email."],
        ["No Sale of Data", "We do not sell data, use it for advertising or make automated decisions about people."],
      ]],
      ["What We Receive", [
        ["Applications", "An application contains your answers about age and occupation, links to your pages, a nickname if you choose to give one, and the nickname of the member who invited you. It may reveal your sex life or sexual orientation, so we use it only with the explicit consent you give in the application.", ["gdprSpecial"]],
        ["Messages and Reports", "When you write to us or report a scam, we receive your message and the account or address you write from. We use them to answer you, to protect creators and the public from fraud, which is our legitimate interest, and to defend legal claims."],
        ["Requests for Help and Evidence", "If you ask for help with a leak, blackmail, doxing, fraud or another violation, we receive what you choose to send, including evidence. It may reveal your sex life or sexual orientation. We use it with your explicit consent to help you, and where necessary to establish, exercise or defend legal claims.", ["gdprSpecial"]],
        ["Donations", "We accept donations in Monero so that we do not have to collect donors’ personal data. We see only the amount and the time of a donation, not who sent it."],
        ["Help at Your Request", "If you ask us to act for you and the law requires more information, we ask for it separately and use it only for that purpose."],
      ]],
      ["Google Analytics and Service Providers", [
        ["Google Analytics", "Google Analytics runs only if you agree. Google collects and processes that data automatically under its own terms. We see only general statistics, without names, and use no other analytics. You may turn it off at any time in the Cookie Policy."],
        ["Service Providers", "GitHub hosts the Site and records IP addresses to protect its service. Messages pass through Telegram or Zoho, our email provider. If you choose a donation amount, your browser requests the Monero price from CoinGecko or, if it does not respond, from Kraken, CoinPaprika or CoinLore. These services receive your IP address but not the amount. To work on applications, messages and requests for help, we may use artificial intelligence services operated by companies based in the United States. We enter only what the task reasonably requires, without names and personal details that it does not need. If you do not want this, tell us. Each provider applies its own terms, and data may be processed in the United States and other countries with the safeguards provided by law."],
        ["Other Disclosure", "We send information to platforms or public authorities when you ask us to or when the law requires it, as described in the Confidentiality and Pseudonym Policy. Our reports to the United Nations and other international organizations do not identify you without your consent. To warn the public, we may publish the username, ID and links of an account used for fraud."],
      ]],
      ["Retention", [
        ["Applications and Membership", "We keep an application while you are a candidate and delete it once it is decided. While you are a member, or a former member with candidate status, we keep only your nickname, your contact account and links to your pages, and we delete them when you leave."],
        ["Messages and Reports", "We delete messages, reports and evidence when the matter is closed."],
        ["Exceptions", "We keep data longer only if the law requires it or if a dispute or investigation is pending or expected. Financial records are kept for at least three years after the end of the fiscal year.", ["unaRecords"]],
      ]],
      ["Your Rights", [
        ["Your Choices", "You may obtain, correct, transfer or delete your data, restrict or object to its use, and withdraw your consent at any time. Withdrawal does not affect what was done before it.", ["gdprRights"]],
        ["How to Exercise Your Rights", "Write to members@gaycreators.org from the account or address by which we know you. No identity document is needed. We respond free of charge within one month. You may also complain to the data protection authority of your country."],
        ["Adults Only", "The Site and the Association are intended for persons aged 18 and older. If we learn that we have received a minor’s data, we delete it unless the law requires us to preserve or report it."],
        ["Changes", "We publish changes to this Policy on this page with a new effective date."],
      ]],
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    short: "Cookie Policy",
    seo: "What cookies and local storage entries gaycreators.org keeps in your browser, when Google Analytics runs and how to withdraw consent in one click.",
    articles: [
      ["Use of Cookies", [
        ["What We Store", "The Site keeps small entries in your browser: cookies and local storage entries. Without your consent, only the necessary entries are used.", ["eprivacy"]],
        ["No Advertising Cookies", "The Site does not use advertising cookies."],
      ]],
      ["Necessary Entries", [
        ["Saved Until You Delete Them", "“lang” is the language you chose. “country” is the country you chose in the guides. “analytics” is your answer about analytics."],
        ["Deleted When You Close the Tab", "“from” is the website that referred you. “reloaded” marks that a page was reloaded after an error."],
        ["Use", "These entries stay on your device. The referring website is passed to Google Analytics only after you consent."],
      ]],
      ["Analytics", [
        ["Google Analytics Cookies", "If you consent, Google Analytics sets the cookies “_ga” and “_ga_CZS5M3C1BE” for up to two years. They help us count visits."],
        ["Data Received by Google", "Google receives data about your browser, device, approximate location and the pages you view. The text of applications and reports is never sent to Google Analytics."],
        ["Disabled Features", "Advertising features and Google Signals are turned off."],
      ]],
      ["Your Choice", [
        ["First Visit", "On your first visit, the Site asks whether you accept analytics and waits for your answer. Google Analytics does not run before you accept. If you decline, the Site works in full."],
        ["Changing Your Choice", "You may turn analytics on or off on this page at any time. When you turn it off, the Site deletes the Google Analytics cookies."],
        ["Browser Settings", "You may delete all entries in your browser settings. The Site will continue to work."],
      ]],
    ],
  },
  {
    slug: "terms",
    title: "Terms of Use",
    short: "Terms of Use",
    seo: "Terms of Use of gaycreators.org: age requirement, guides and sample letters, prohibited conduct, copyright notices, liability and Texas law.",
    articles: [
      ["Acceptance", [
        ["Agreement and Age", "By using the website gaycreators.org (the “Site”), you accept these Terms of Use (the “Terms”) and confirm that you are at least 18 years of age. If you do not accept the Terms, do not use the Site."],
        ["Free Use", "The guides, sample letters and forms on the Site (the “Materials”) are free of charge."],
        ["Changes to the Terms", "The Association may change these Terms at any time by publishing a new version on this page. A new version applies to use of the Site after its publication and does not apply to events that occurred before it."],
      ]],
      ["The Site and the Materials", [
        ["Legal Information", "The Materials provide general legal information and are not a substitute for the advice of an attorney.", ["texasPractice"]],
        ["No Attorney–Client Relationship", "The Association is not a law firm. Neither use of the Site nor correspondence with the Association creates an attorney–client relationship."],
        ["Your Statements and Deadlines", "You are responsible for the accuracy of every statement you sign and send, and for meeting every deadline that applies to your case."],
        ["Requests for Help", "The Association decides in its sole discretion which requests it accepts and what help it gives. A message to the Association does not create membership or oblige the Association to act."],
        ["Changes to the Site", "The Association may change, suspend or close the Site, or any part of it, at any time and without notice."],
      ]],
      ["Prohibited Conduct", [
        ["False Statements", "You may not use the Site or the Materials to submit a knowingly false report, including a false report of fraud, or to impersonate another person."],
        ["Impersonation of the Association", "You may not present yourself, an account, a website or a wallet as belonging to or authorized by the Association. The official channels of the Association are the addresses at gaycreators.org and the Telegram channel t.me/GayCreators.", ["texasImpersonation", "usFalseOrigin"]],
        ["Sexual Material Depicting Minors", "You may not send the Association sexual material depicting a person under the age of 18 for any purpose, including as evidence. Report it directly to the police or, in the United States, to the National Center for Missing & Exploited Children at report.cybertip.org. The Association does not request, review or forward such material and reports attempts to send it to the competent authorities.", ["usMinors"]],
        ["Privacy of Members", "You may not attempt to uncover the identity of Founders, members or persons who seek help from the Association, collect information about them, or disclose it."],
        ["Security of the Site", "You may not interfere with the operation of the Site, bypass its security, or use the Site to harass any person or to break the law. You may not access, or attempt to access, without authorization the Site, the accounts, the email or the devices of the Association or its members, including by phishing or malicious software. A person injured by such access may have a claim for damages and attorney’s fees.", ["usHacking", "texasHacking", "texasHackingSuit"]],
        ["Measures", "The Association may restrict the access of any person who violates these Terms, preserve evidence, report the violation to the competent authorities, and seek damages and injunctive relief."],
        ["Protected Rights", "Nothing in these Terms prevents any person from reporting a crime, communicating with a public authority or an attorney, or giving testimony.", ["usRetaliation"]],
      ]],
      ["Warnings About Fraud", [
        ["Review Before Publication", "The Association reviews a report of fraud and the evidence provided with it before it publishes a warning. A report does not oblige the Association to publish one."],
        ["Response and Correction", "The holder of an account named in a warning may respond at compliance@gaycreators.org. The Association reviews the response and corrects or withdraws a warning that proves to be wrong."],
      ]],
      ["Intellectual Property", [
        ["Your Right to Use the Materials", "You may copy, adapt and translate the Materials to protect your own rights, and send the letters in your own name without crediting the Association."],
        ["Helping Others", "Attorneys, nonprofit organizations and any other person may use the Materials in the same way to help another person at that person’s request."],
        ["Republication", "You may republish the Materials for noncommercial purposes with a link to the Site. An adapted version may not be presented as a text of the Association."],
        ["Reserved Rights", "All other rights are reserved. The name and logo of GCN may be used only with written permission."],
        ["No Sexually Explicit Images", "The Site contains no sexually explicit images."],
        ["Copyright Notices", "If material on the Site infringes your copyright, write to legal@gaycreators.org with the information listed in 17 U.S.C. § 512(c)(3).", ["dmca"]],
      ]],
      ["Liability", [
        ["No Warranties", "THE SITE AND THE MATERIALS ARE PROVIDED “AS IS” AND “AS AVAILABLE”. TO THE FULLEST EXTENT PERMITTED BY LAW, THE ASSOCIATION DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING ANY WARRANTY THAT THE MATERIALS ARE ACCURATE, COMPLETE OR CURRENT OR WILL PRODUCE A PARTICULAR RESULT."],
        ["Limitation of Liability", "TO THE FULLEST EXTENT PERMITTED BY LAW, THE ASSOCIATION IS NOT LIABLE FOR ANY LOSS ARISING FROM USE OF THE SITE OR THE MATERIALS, FROM DECISIONS OF PLATFORMS OR PUBLIC AUTHORITIES, FROM THIRD-PARTY WEBSITES, OR FROM INTERRUPTION OR CLOSURE OF THE SITE, EVEN IF THE LOSS RESULTS FROM THE NEGLIGENCE OF THE ASSOCIATION."],
        ["Protected Persons", "Every disclaimer and limitation in these Terms also protects the Founders, Council Members, members, volunteers and authorized persons of the Association, and each of them may rely on it. None of them is personally liable for the obligations of the Association merely because of that role.", ["unaEntity"]],
        ["Your Responsibility", "To the extent permitted by law, you shall compensate the Association and the persons protected by these Terms for losses and reasonable legal expenses caused by your intentional violation of the Article on Prohibited Conduct."],
        ["Rights Preserved", "These Terms do not limit any liability or any right that cannot be limited by law."],
      ]],
      ["Governing Law and Disputes", [
        ["Notice Before a Claim", "Before bringing a claim against the Association, you shall describe it in writing to legal@gaycreators.org and allow thirty (30) days to resolve it. This does not apply to requests for urgent court protection or where a deadline to sue would expire."],
        ["Governing Law and Venue", "These Terms are governed by the laws of the State of Texas, and disputes shall be heard exclusively by the state and federal courts located in Texas. Mandatory rights under the law of your own country are preserved."],
        ["No Waiver", "A delay or failure by the Association to enforce any provision is not a waiver of it."],
        ["Severability and Current Version", "If any provision is held invalid, the remaining provisions continue in effect. The version published on this page applies."],
      ]],
    ],
  },
];

export const DOCS_PATH = "/documents/";
export const docPath = (slug: string) => `${DOCS_PATH}${slug}/`;
export const roman = (n: number) => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][n - 1];
