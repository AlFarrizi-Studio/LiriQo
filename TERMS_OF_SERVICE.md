# LiriQo API — Terms of Service

**Last updated:** December 5, 2026  
**General Terms effective date:** December 4, 2026  
**Mandatory Client Header Enforcement date:** January 7, 2027  
**Service:** LiriQo Public Lyrics API  
**Official API base URL:** <https://api.liriqo-alfarrizi.my.id/v1>  
**Project:** [AlFarrizi-Studio/LiriQo](https://github.com/AlFarrizi-Studio/LiriQo)

These Terms of Service (the **"Terms"**) explain the conditions under which you may access and use the hosted LiriQo Public Lyrics API (the **"Service"**). They are intended for individual users, developers, application owners, organizations, automated clients, and anyone whose software sends requests to the Service.

Please read these Terms before integrating or continuing to use the API. By accessing or using the Service, you acknowledge that you have read and agree to these Terms, to the extent permitted by applicable law. **If you do not agree, you must stop using the Service.**

> [!IMPORTANT]
> **Mandatory client headers — January 7, 2027**
>
> From **January 7, 2027**, every API request must include both a valid `User-Agent` and a valid `X-Client-ID` header. Requests with missing, empty, or invalid required headers may be rejected as **unauthorized or invalid requests**. A missing or incorrectly typed header alone does **not** automatically result in a permanent IP ban.
>
> Permanent IP bans remain available for serious abuse, such as spambot activity, request flooding, malicious traffic, or deliberate attempts to bypass Service protections. Permanent IP bans are final and are not eligible for appeal, unban, reconsideration, or blacklist removal.

---

## 1. Definitions

For clarity, the following terms have these meanings throughout this document:

- **"LiriQo," "we," "us," or "our"** means the LiriQo project, its maintainers, and people authorized to operate or maintain the hosted Service.
- **"You" or "your"** means any person, developer, organization, application owner, or other entity that accesses or uses the Service.
- **"API" or "Service"** means the hosted LiriQo Public Lyrics API available at the official API base URL, including its current endpoints and any additional endpoints made available under that API.
- **"Client"** means any application, website, browser extension, mobile application, desktop program, backend, script, bot, proxy, integration, or other software that sends requests to the API.
- **"Request"** means an HTTP request sent to the Service, including a new request, retry, scheduled request, background request, or request initiated by another component on your behalf.
- **"User-Agent"** means the HTTP request header used to identify the software or client making a request.
- **"X-Client-ID"** means the HTTP request header used to identify a particular client integration or installation consistently across its requests.
- **"Source IP address"** means the public IP address that the Service observes as the origin of a request. Depending on your network, this may be a shared address used by multiple devices or users.
- **"Third-party content"** means lyrics, translations, romanizations, music metadata, source references, and other material obtained from or associated with external providers or rights holders.
- **"Operator"** means the people or systems authorized to maintain, secure, and administer the hosted Service.

## 2. Scope and Relationship to the Repository License

2.1. These Terms apply to every person and Client accessing the hosted API, whether the use is personal, educational, experimental, internal, public, or commercial.

2.2. These Terms apply to all API routes and request types made available by LiriQo. This includes, where available, lyrics retrieval, search, LRC, plain-text, TTML, statistics, health checks, and future API endpoints. Do not assume that a route is exempt because it is used for monitoring, testing, development, or background processing.

2.3. These Terms govern use of the **hosted API service**. They do not replace the license governing source code in the GitHub repository. Repository source code is governed by the license and notices included with that code. Permission to use repository code does not grant unlimited access to the hosted API, waive these Terms, or authorize abusive API traffic.

2.4. If LiriQo publishes a separate written agreement that expressly applies to a particular Client or use case, that agreement will control only where it explicitly conflicts with these Terms.

## 3. Effective Dates and Transition Period

3.1. The general usage rules in these Terms are effective from the General Terms effective date shown above.

3.2. The mandatory `User-Agent` and `X-Client-ID` enforcement policy begins on **January 7, 2027**.

3.3. **Before January 7, 2027:** developers and operators should update, test, and deploy their Clients so that both required headers are present on every API request. The period before enforcement is provided to allow integrations to be updated; it is not permission to disregard the requirement after the enforcement date.

3.4. **On and after January 7, 2027:** requests that do not satisfy the mandatory header requirement may be rejected as unauthorized or invalid requests. Missing, empty, or incorrectly formatted headers alone do not automatically result in a permanent IP ban. Permanent IP bans remain reserved for serious abuse and deliberate attempts to bypass Service protections, as described in Section 8.

3.5. Do not rely on old code samples, cached documentation, tutorials, or third-party examples that omit these headers. The mandatory-header policy in these Terms takes priority over older integration examples once enforcement begins.

## 4. Mandatory Client Identification Headers

Starting **January 7, 2027**, both headers below are required for every request to the Service.

| Header | Required behavior |
| --- | --- |
| `User-Agent` | Must be present, non-empty, and identify the application or client that is making the request. Include the application name and version where practical. |
| `X-Client-ID` | Must be present, non-empty, and contain a stable identifier assigned to the relevant Client or installation. Reuse the same identifier for requests from that Client. |

### 4.1. `User-Agent` requirements

Your `User-Agent` must:

- Identify the real application, integration, or software making the request.
- Be descriptive enough to distinguish your Client from unrelated applications.
- Include a version number when your software has one, for example `ExampleMusicApp/2.1.0`.
- Remain truthful. Do not impersonate LiriQo, another developer's software, a browser, or an unrelated application to disguise the source of traffic.
- Be included on every API request, including retries and background requests.

An empty value, a whitespace-only value, a deliberately misleading value, or a value that does not meaningfully identify the Client may fail validation.

### 4.2. `X-Client-ID` requirements

Your `X-Client-ID` must:

- Identify your Client integration or installation consistently.
- Be generated or assigned according to your application's design and remain stable across that Client's requests.
- Be reused instead of being regenerated for every API call.
- Be different from identifiers used by unrelated integrations where separate identification is appropriate.
- Not be copied from another application or deliberately rotated to evade rate limits, restrictions, or enforcement.

The header is an identifier, **not** an authentication credential, password, API key, or proof that a request is authorized. Do not place passwords, access tokens, private keys, email addresses, phone numbers, or other sensitive personal information in this header.

LiriQo does not specify a single mandatory identifier format in these Terms. Unless the official API documentation publishes a stricter format, use a stable, non-empty identifier that your Client can preserve and send consistently.

### 4.3. Both headers are required together

Providing only one of the two headers is not sufficient. For example:

- `User-Agent` present, `X-Client-ID` missing: **non-compliant**.
- `X-Client-ID` present, `User-Agent` missing: **non-compliant**.
- Both headers present but empty or invalid: **non-compliant**.
- Both headers present with truthful, usable values: compliant with this header requirement, subject to the rest of these Terms.

### 4.4. Example HTTP request

```http
GET /v1/health HTTP/1.1
Host: api.liriqo-alfarrizi.my.id
User-Agent: ExampleMusicApp/2.1.0
X-Client-ID: examplemusicapp-installation-7f3a2b1c
```

### 4.5. Example using cURL

```bash
curl "https://api.liriqo-alfarrizi.my.id/v1/health" \
  -H "User-Agent: ExampleMusicApp/2.1.0" \
  -H "X-Client-ID: examplemusicapp-installation-7f3a2b1c"
```

Replace the example values with identifiers appropriate to your own application. Do not copy the example identifier as a shared identifier for unrelated Clients.

### 4.6. Example using server-side JavaScript

```javascript
const API_BASE = "https://api.liriqo-alfarrizi.my.id/v1";

const response = await fetch(`${API_BASE}/health`, {
  headers: {
    "User-Agent": "ExampleMusicApp/2.1.0",
    "X-Client-ID": "examplemusicapp-installation-7f3a2b1c",
  },
});

if (!response.ok) {
  throw new Error(`LiriQo API returned HTTP ${response.status}`);
}

const data = await response.json();
```

This example is intended for a server-side JavaScript runtime where the application can set the required headers. Replace the sample application name, version, and client identifier with your own values.

### 4.7. Browser and extension integrations

Some browsers restrict scripts running on ordinary webpages from setting or overriding certain HTTP headers, including `User-Agent`. Browser-generated CORS preflight requests may also behave differently from the actual API request.

If your browser-based Client cannot reliably send both required headers, use an appropriate backend or controlled proxy that adds the headers to the API request. Do not assume that a header was sent merely because it appears in your application code. Verify the request that actually reaches the LiriQo API.

You remain responsible for the requests sent by your integration, including requests forwarded through your own backend, proxy, serverless function, worker, extension, or other intermediary.

### 4.8. Header forwarding and deployment checks

Before deploying an update, check every layer that can create, forward, rewrite, or retry an API request. Common failure points include HTTP libraries, reverse proxies, API gateways, serverless functions, scheduled jobs, background workers, browser extensions, and mobile or desktop networking libraries.

A header configured in one component may be removed or replaced by another component. Your integration is compliant only when both required headers reach the LiriQo API with usable values.

## 5. Acceptable Use

You may use the Service for legitimate lyrics lookup, music application features, development, testing, and reasonable integrations, provided that your use complies with these Terms, applicable law, and relevant third-party rights.

Acceptable use includes, for example:

- Retrieving lyrics or supported lyric formats for a user-requested track.
- Searching for a track using supported metadata or identifiers.
- Displaying available lyrics and metadata in a music player or related application, subject to applicable rights and attribution requirements.
- Testing an integration at a reasonable rate without disrupting the Service.
- Caching suitable results where appropriate to avoid unnecessary repeated requests.

Public availability does not mean unlimited capacity, unrestricted scraping permission, a guaranteed service level, or permission to send requests without identifying your Client.

## 6. Prohibited Activities

You must not directly or indirectly do any of the following, and you must not help another person or system do them:

1. Deliberately submit deceptive or falsified client-identification values, impersonate another Client, or manipulate headers to evade identification or protective controls. An accidental omission, typo, or malformed header is handled as an unauthorized or invalid request under Section 8 and is not, by itself, grounds for a permanent IP ban.
2. Use a false `User-Agent`, impersonate another Client, copy another application's `X-Client-ID`, or misrepresent where requests originate.
3. Generate excessive, abusive, repetitive, unnecessary, or uncontrolled traffic.
4. Run aggressive polling loops, uncontrolled retry loops, or parallel duplicate lookups that create avoidable load.
5. Operate spambots, request-flooding scripts, or automated systems designed to spam, overload, disrupt, or degrade the API or its infrastructure.
6. Bypass, evade, disable, or attempt to defeat rate limits, IP restrictions, client identification, caching controls, security checks, or other protective mechanisms.
7. Rotate IP addresses, VPN exits, proxy servers, network routes, or client identifiers for the purpose of continuing activity after a restriction or avoiding enforcement.
8. Attempt to access private systems, internal resources, credentials, logs, infrastructure, or data without authorization.
9. Probe, scan, exploit, or interfere with the API or its hosting environment in a way that is unauthorized or disruptive.
10. Intentionally send malformed or oversized requests, exploit parsing behavior, or otherwise attempt to crash, exhaust, or degrade Service resources.
11. Resell, repackage, mirror, or provide uncontrolled public access to the API in a way that causes abusive traffic, misrepresents the source of the Service, or violates these Terms.
12. Use the Service to violate applicable laws, infringe intellectual property or other third-party rights, or breach applicable upstream provider terms.
13. Remove, conceal, or misrepresent source attribution or ownership notices where they are supplied and applicable.
14. Use the Service in a manner that creates avoidable harm to other users, upstream providers, or the reliability of the Service.

The examples above are not exhaustive. Conduct that threatens the security, availability, integrity, or lawful operation of the Service may also be restricted.

## 7. Rate Limits, Retries, Caching, and Efficient Requests

7.1. The Service may apply request limits, quotas, concurrency controls, caching rules, temporary restrictions, or other operational safeguards. The Operator may adjust these controls in response to traffic, capacity, abuse, upstream restrictions, or security requirements.

7.2. Unless the official documentation or a separate written agreement expressly states a limit, do not assume that a particular number of requests per second, minute, hour, or day is guaranteed or permanently permitted.

7.3. If the API returns HTTP `429 Too Many Requests`, reduce or stop requests and respect the `Retry-After` response header when it is provided. Do not immediately repeat the same request in a tight loop.

7.4. For temporary failures such as HTTP `503`, use bounded retries with exponential backoff and reasonable delays. Do not retry indefinitely.

7.5. If the API returns HTTP `403`, do not repeatedly resend the same unchanged request in an attempt to force access. Check your request configuration and the published documentation. Repeated attempts to bypass a restriction may be treated as abuse.

7.6. Avoid frequent polling and parallel duplicate requests. Reuse a valid result when appropriate, cache data responsibly, and request only the information your application actually needs.

7.7. Do not assume that a successful request grants permission to send the same request without limits. The Operator may apply controls at the IP, Client, endpoint, or service level.

7.8. The Service may use upstream providers whose own availability, access rules, and response limits affect the result. You must not attempt to defeat upstream restrictions through the LiriQo API.

## 8. Request Rejection, Abuse Enforcement, and Permanent IP Blocking

This section distinguishes ordinary client-identification errors from serious activity that may justify a permanent IP ban.

### 8.1. Missing or invalid mandatory headers

Starting **January 7, 2027**, every request must contain both required headers described in Section 4. If either header is missing, empty, malformed, or otherwise fails basic validation, the affected request may be rejected as an **unauthorized or invalid request**. The API may return an appropriate client-error response according to its implementation.

A missing header, an accidental typo, an outdated client, or a configuration mistake does **not**, by itself, automatically cause a permanent IP ban. The Client should correct its configuration and send a properly formed request. Clients should not repeatedly resend an unchanged invalid request; they should fix the underlying issue first.

### 8.2. Circumstances that may result in a permanent IP ban

Permanent IP blocking remains an enforcement measure for serious or repeated abuse that threatens the security, availability, integrity, or operation of the Service. Examples include, but are not limited to:

- Operating spambots or malicious automated traffic.
- Request flooding, deliberate overload attempts, or sustained abusive traffic.
- Deliberately bypassing rate limits, access restrictions, or other protective controls.
- Intentionally spoofing or falsifying client identity to conceal abusive activity or evade enforcement.
- Continuing prohibited activity through alternate Client IDs, proxies, VPNs, or IP addresses after a restriction has been applied.
- Attempting to exploit, disrupt, compromise, or damage the API or its infrastructure.

The Operator may consider the nature, frequency, intent, and operational impact of the activity when deciding whether permanent IP blocking is appropriate. A single accidental missing or invalid header is not, by itself, sufficient grounds for a permanent IP ban under this policy.

### 8.3. Permanent status and no appeals

A permanent IP ban imposed for serious abuse or deliberate evasion is intended to remain in effect indefinitely and is not an ordinary temporary rate limit.

**LiriQo will not accept or process requests to appeal, reverse, reconsider, whitelist, unblock, or remove an IP address from the blocklist after a permanent IP ban has been imposed under this section.** This applies to requests submitted through GitHub Issues, discussions, email, social media, or other support channels.

The no-appeal rule applies to permanent IP bans for serious abuse or deliberate evasion. It does not convert an ordinary unauthorized/invalid response caused by a missing, mistyped, or malformed header into a permanent IP ban.

### 8.4. Shared, dynamic, and carrier-grade NAT addresses

An IP address may be shared by many people or devices. This can happen on campus networks, workplaces, public Wi-Fi, mobile carrier networks, carrier-grade NAT (CGNAT), VPN services, and proxy networks.

Because enforcement may be IP-based, a permanent block imposed for serious abuse may affect other users or applications that share the same public IP address, even if they did not personally create the abusive traffic. The Operator cannot guarantee that an IP-based block will affect only one individual or one device.

Operators of shared networks and application owners should monitor traffic generated by their Clients and take reasonable steps to prevent abuse. Shared-IP impact does not create an appeal right for a permanent IP ban imposed under this section.

### 8.5. Do not attempt to evade a ban

Using another IP address, VPN, proxy, alternate network, or regenerated Client ID to continue prohibited activity after a permanent block may be treated as further deliberate evasion and may result in additional restrictions. A change in network address is not permission to bypass these Terms.

### 8.6. Enforcement for other violations

Depending on the severity and operational impact of a violation, the Operator may apply one or more measures, including request rejection, throttling, endpoint restrictions, Client ID restrictions, temporary suspension, or permanent IP blocking. The Operator may act automatically or manually where appropriate to protect the Service.

### 8.7. No guaranteed warning

The Operator is not required to issue an individual warning before applying an automated security or abuse restriction. Public announcements, repository documentation, and these Terms are the notice of the policy. You are responsible for monitoring official LiriQo announcements and keeping your integration compliant.
## 9. Lyrics, Metadata, Attribution, and Third-Party Rights

9.1. LiriQo may retrieve, aggregate, normalize, parse, or return lyrics and related information from independent third-party sources. Data availability and format support may vary by track, provider, region, time, and upstream service conditions.

9.2. Lyrics, translations, romanizations, recordings, artwork, metadata, trademarks, and other third-party materials are not automatically owned by LiriQo. Rights remain with their respective authors, publishers, owners, licensors, or providers.

9.3. Access to content through the API does not grant you a copyright license, ownership interest, redistribution right, synchronization right, public-performance right, or other permission that has not otherwise been granted by the relevant rights holder.

9.4. You are responsible for determining whether your collection, storage, display, modification, distribution, or other use of returned content is permitted under applicable law and relevant third-party terms.

9.5. Preserve provider names, source references, attribution fields, and other notices when they are supplied and applicable to your use. Do not knowingly remove or falsify attribution.

9.6. Do not represent third-party lyrics or metadata as original content created by you or by LiriQo when that is not accurate.

9.7. A successful API response does not guarantee that the content is complete, accurate, current, properly licensed for your intended use, or available for every song or territory.

9.8. LiriQo may change, disable, or remove an upstream integration if a provider changes its service, access policy, technical behavior, or availability.

## 10. Data, Privacy, and Client Identifiers

10.1. Do not include passwords, authentication tokens, private keys, financial information, or unnecessary sensitive personal information in API query parameters, URLs, `User-Agent`, or `X-Client-ID` values.

10.2. The `X-Client-ID` header is intended for Client identification and operational protection. It is not a secure authentication mechanism and should not be treated as a secret.

10.3. To operate, troubleshoot, rate-limit, and protect the Service, the Operator may process request-related technical information such as source IP addresses, request timestamps, requested paths, header values, response status codes, latency, and error information, subject to applicable law and any separate privacy notice published by LiriQo.

10.4. You are responsible for making sure that your own Client handles its users' information lawfully and transparently. Do not send information to LiriQo unless it is necessary for the requested API operation.

10.5. Nothing in this section should be interpreted as a promise that the Service provides user accounts, private storage, end-to-end encryption, or a particular data-retention period unless those features or commitments are expressly documented elsewhere.

## 11. Security and Vulnerability Reporting

11.1. Do not attempt to gain unauthorized access to the Service, its hosting environment, internal systems, credentials, monitoring systems, or data.

11.2. Do not conduct disruptive penetration tests, vulnerability scans, load tests, stress tests, denial-of-service tests, or automated security testing against the public Service without prior written authorization from the Operator.

11.3. If you believe you have identified a security issue, do not exploit it, extract data, disrupt service, or publicly disclose sensitive technical details before giving the maintainers a reasonable opportunity to assess it. Use the official project contact or repository channels to report the issue responsibly.

11.4. A security report is not permission to continue testing or accessing systems beyond what is authorized. The mandatory-header policy and other applicable requirements continue to apply.

## 12. Service Availability, Accuracy, and Changes

12.1. The Service is provided on an availability-permitting basis. LiriQo does not promise uninterrupted access, a particular uptime percentage, a fixed response time, permanent endpoint availability, or compatibility with every Client, device, track, provider, or network.

12.2. Results may be incomplete, unavailable, delayed, mismatched, or different between requests. Lyrics synchronization, translations, romanization, provider attribution, and metadata depend on the availability and quality of the underlying sources.

12.3. The Operator may add, modify, limit, suspend, replace, or discontinue endpoints, response fields, providers, features, infrastructure, request limits, or other Service behavior when reasonably necessary for maintenance, security, reliability, legal compliance, or operational reasons.

12.4. The Operator may temporarily restrict access during an incident, maintenance window, suspected abuse event, upstream outage, or infrastructure problem.

12.5. Do not use the Service as the sole dependency for emergency, safety-critical, financial, medical, or other high-impact operations. You are responsible for validating results and providing appropriate fallback behavior in your own application.

12.6. Check the official status page and repository announcements for current service information:

- **Status page:** <https://status.liriqo-alfarrizi.my.id/>
- **GitHub Releases:** <https://github.com/AlFarrizi-Studio/LiriQo/releases>
- **Repository:** <https://github.com/AlFarrizi-Studio/LiriQo>

## 13. Developer and Application Owner Responsibilities

If you build, distribute, host, or operate a Client that uses LiriQo, you are responsible for the complete integration and for making sure that its users and components do not cause violations.

At a minimum, you must:

- Read and follow the current Terms and API documentation.
- Add both mandatory headers before the enforcement date.
- Confirm that both headers reach the API on every applicable request.
- Use a truthful application name and version in `User-Agent`.
- Persist and reuse a suitable `X-Client-ID` for the relevant Client.
- Ensure that proxies, gateways, workers, background jobs, retries, and other intermediaries do not drop the headers.
- Respect rate limits and `Retry-After` when supplied.
- Use bounded retries and avoid duplicate or unnecessary requests.
- Handle errors, missing results, and unavailable formats gracefully.
- Preserve applicable third-party source attribution.
- Inform relevant team members, customers, or users about requirements that affect their use of your integration.
- Update your application when LiriQo publishes material API or policy changes.

You remain responsible for requests generated by your application even when those requests are initiated by a third-party library, hosting platform, scheduled process, or another person using your application.

## 14. Suspension, Restriction, and Termination of Access

14.1. The Operator may restrict or terminate access to protect the Service, its infrastructure, upstream providers, other users, or compliance with applicable law.

14.2. Missing or invalid mandatory headers are handled as unauthorized or invalid requests under Section 8. Permanent IP bans remain reserved for serious abuse or deliberate evasion as described in that section.

14.3. Ending your use of the Service does not reverse a permanent IP block imposed for serious abuse or deliberate evasion. Such bans remain subject to the no-appeal and no-removal policy described above.

14.4. The Operator is not required to maintain access for a particular Client, developer, organization, source IP address, or use case.

## 15. Disclaimers and No Service-Level Guarantee

15.1. To the maximum extent permitted by applicable law, the Service is provided **"AS IS"** and **"AS AVAILABLE,"** without warranties, conditions, or guarantees of any kind, whether express, implied, or statutory.

15.2. To the maximum extent permitted by law, LiriQo disclaims implied warranties including merchantability, fitness for a particular purpose, availability, accuracy, completeness, non-infringement, and uninterrupted operation.

15.3. LiriQo does not warrant that every request will succeed, every song will be found, every provider will remain available, every lyric will be accurate, or every response will contain a particular timing level or format.

15.4. You are responsible for independently validating responses and deciding whether they are suitable for your application and intended use.

## 16. Limitation of Liability

16.1. To the maximum extent permitted by applicable law, the LiriQo maintainers, contributors, and Operators will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for loss of data, revenue, profits, business opportunities, goodwill, service access, or anticipated savings arising out of or related to the Service or these Terms.

16.2. To the maximum extent permitted by applicable law, this limitation applies whether a claim is based on contract, tort, negligence, strict liability, or another legal theory, and whether or not the possibility of the damage was known.

16.3. Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited under applicable law.

## 17. Your Responsibility for Claims and Misuse

To the extent permitted by applicable law, you are responsible for claims, losses, liabilities, and reasonable expenses arising from your Client, your misuse of the Service, your violation of these Terms, or your infringement of third-party rights. This section does not require you to assume responsibility for a matter to the extent that applicable law prohibits it.

## 18. Changes to These Terms

18.1. LiriQo may revise these Terms to reflect changes in the Service, infrastructure, security requirements, abuse patterns, third-party provider conditions, or applicable law.

18.2. The latest version will be published in the official GitHub repository. Material changes may also be announced through GitHub Releases.

18.3. The **Last updated** date at the top of this document indicates when the published text was most recently revised. Any separately stated effective date or enforcement date controls when that particular requirement begins to apply.

18.4. You are responsible for reviewing the current Terms and relevant announcements periodically. Continued use after a revised version becomes effective constitutes acceptance of the revised Terms to the extent permitted by applicable law.

18.5. If you do not agree to a revision, you must stop using the Service before the revised Terms apply to your continued use.

## 19. General Provisions

19.1. **No waiver.** If the Operator does not immediately enforce a provision, that does not mean the provision has been waived.

19.2. **Severability.** If a provision is found unenforceable under applicable law, it will be limited or removed only to the extent necessary. The remaining provisions will continue to apply to the extent legally permitted.

19.3. **No partnership.** Use of the Service does not create an employment, agency, partnership, joint venture, or representative relationship between you and LiriQo.

19.4. **No transfer of rights.** You may not transfer your access rights or obligations under these Terms in a way that bypasses these Terms or misrepresents the Client responsible for requests.

19.5. **Entire terms for API use.** These Terms, together with applicable API documentation and any separate written agreement that expressly applies to you, describe the conditions for using the hosted API. They do not replace the separate license for repository source code.

19.6. **Applicable law.** You must comply with the laws and regulations applicable to your use of the Service. Nothing in these Terms is intended to remove protections that cannot be waived under applicable law.

## 20. Questions, Technical Support, and Official Links

For general technical questions, documentation corrections, and bug reports, use the official project resources:

- **GitHub repository:** <https://github.com/AlFarrizi-Studio/LiriQo>
- **GitHub Issues:** <https://github.com/AlFarrizi-Studio/LiriQo/issues>
- **GitHub Releases:** <https://github.com/AlFarrizi-Studio/LiriQo/releases>
- **API base URL:** <https://api.liriqo-alfarrizi.my.id/v1>
- **Official status page:** <https://status.liriqo-alfarrizi.my.id/>

These channels are for legitimate technical communication. They are **not** a way to submit an appeal, request an exception, or ask for removal of a permanent IP ban imposed for serious abuse or deliberate evasion under Section 8. Such requests will not be accepted or processed.

---

## Final Acknowledgment

By accessing or using the LiriQo Public Lyrics API, you acknowledge that:

1. You have read and understood these Terms of Service.
2. You are responsible for the requests sent by your Client and the systems operating on your behalf.
3. Starting **January 7, 2027**, every API request must include both a valid `User-Agent` and a valid `X-Client-ID`.
4. Requests with missing, empty, or invalid mandatory headers may be rejected as unauthorized or invalid. Such a header error alone does not automatically result in a permanent IP ban.
5. Permanent IP bans remain available for serious abuse or deliberate evasion of Service protections. **No appeal, unban, reconsideration, or blacklist-removal request will be accepted for a permanent IP ban.**

**If you cannot or do not agree to these requirements, do not use the LiriQo API.**

© 2026 LiriQo / AlFarrizi-Studio. All rights reserved where applicable.


# Appendix A — Mandatory Client Identification Policy Notice

This appendix summarizes the client-identification requirements and enforcement approach for developers and API consumers. It must be read together with Sections 3, 4, 6, and 8 of these Terms.

## Mandatory Client Headers — Effective January 7, 2027

Starting **January 7, 2027**, all clients and applications accessing the **LiriQo API** must include both of the following HTTP headers in every API request.

### 🔐 Mandatory HTTP Headers

| Header | Requirement |
| --- | --- |
| `User-Agent` | Must truthfully identify the application or client making the request. |
| `X-Client-ID` | Must provide a non-empty, unique, and stable client identifier. |

**Example request:**

```http
GET /v1/health HTTP/1.1
Host: api.liriqo-alfarrizi.my.id
User-Agent: YourApp/1.0.0
X-Client-ID: your-unique-client-id
```

**cURL implementation reference:**

```sh
curl "https://api.liriqo-alfarrizi.my.id/v1/health" \
  -H "User-Agent: YourApp/1.0.0" \
  -H "X-Client-ID: your-unique-client-id"
```

### Important Implementation Notes

- Both headers must reach the LiriQo API in every request.
- `User-Agent` must truthfully identify your application or client.
- `X-Client-ID` must remain stable for the relevant client installation or integration.
- Do not generate a random `X-Client-ID` for every request.
- Do not use another application's identity or rotate identifiers to evade restrictions.
- Ensure that proxies, gateways, workers, and backend services preserve the required headers when forwarding requests.

A browser normally supplies its own `User-Agent` header, and browser JavaScript generally cannot override it. Browser-based clients must retain the browser-generated header and send `X-Client-ID`; server-side clients should explicitly set both headers.

### 🚫 Unauthorized Requests and Permanent IP Blocking

These are separate enforcement outcomes:

1. **Missing or invalid headers:** Requests missing either mandatory header, containing an empty value, or failing basic validation may be rejected as **unauthorized or invalid requests**. Correct the client configuration and send a properly formed request. A missing header, accidental typo, or configuration mistake alone does not automatically result in a permanent IP ban.
2. **Serious abuse or deliberate evasion:** Permanent IP blocking remains available for serious or repeated abuse, including spambot activity, request flooding, malicious automated traffic, deliberate bypass of rate limits or access restrictions, and attempts to evade LiriQo's protective controls.

Permanent IP bans imposed for serious abuse or deliberate evasion are final. **No IP unban, appeal, reconsideration, or blacklist-removal request will be accepted.** This no-appeal rule applies to permanent IP bans; it does not apply to ordinary unauthorized/invalid request responses caused by header mistakes.

### 📢 Action Required for All API Consumers

All developers, application maintainers, third-party integrations, and API consumers should update and test their implementations before **January 7, 2027**. Both headers must reach the LiriQo API on every request, including requests made by background jobs, retries, scheduled tasks, proxies, and other intermediate services.

Thank you for your cooperation and continued support of **LiriQo**.

**— LiriQo Development Team**

- **Official API:** <https://api.liriqo-alfarrizi.my.id/v1>
- **Repository:** <https://github.com/AlFarrizi-Studio/LiriQo>
- **Releases and announcements:** <https://github.com/AlFarrizi-Studio/LiriQo/releases>
