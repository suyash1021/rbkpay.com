import React from "react";

const ProhibitedBusinessList = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded-xl  space-y-6">
      <h1 className="text-3xl font-bold text-black">
        Prohibited Business List
      </h1>
      <p className="text-black">
        At the outset, any business that meets any of the following conditions
        are not eligible to use RBK Payments Ltd.'s services:
      </p>
      <ul className="list-disc pl-6 text-black space-y-2">
        <li>
          Are named as restricted persons or entities under any sanctions lists,
          directly or indirectly provide goods or services to or otherwise
          engage or deal in or are located in countries or regions which are
          under sanctions or are deemed high risk by RBK Payments Ltd.
        </li>
        <li>
          Offer products or services that are illegal or relate to any illegal
          activities under the laws of the jurisdictions in which such
          businesses are located or target to,
        </li>
        <li>
          Do not appear to have any legitimate purpose, including without
          limitation, activities such as money laundering, terrorist financing,
          human trafficking, fraud, wildlife trafficking organ trafficking,
          environmental crime, political corruption, trafficking in endangered
          species etc. or
        </li>
        <li>
          RBK Payments Ltd. deems it to be unfair, deceptive or predatory.
        </li>
      </ul>

      <p className="text-black">
        Without prejudice to the generality of the foregoing, the following
        categories of businesses are prohibited from using RBK Payments Ltd.
      </p>

      <ul className="list-decimal pl-6 text-black space-y-2">
        <li>
          Money or value transfer services - Examples of such businesses are
          money transmitters, check cashing, wire transfers, money orders,
          currency exchanges or dealers, bail bonds, collections agencies,
          informal value transfer systems, payment processing
          resellers/downstream processing providers etc.
        </li>
        <li>
          Shell companies or any other structures where the concerned entity is
          owned via nominal ownership or is managed via nominal directors, shell
          banks, bearer share companies, payable-through-account holders or any
          other businesses that appear to circumvent currency controls or
          anti-money laundering norms.
        </li>
        <li>
          Offshore holding/investment companies involved solely in managing or
          investing funds.
        </li>
        <li>
          Virtual currency or stored value or other virtual asset service
          providers - Virtual currency exchanges, miners, administrators and any
          other virtual asset service providers. entities that directly service
          the crypto industry.
        </li>
        <li>
          Entities that are involved in or suspected of being involved in
          manufacturing, use, sale or trade of counterfeit or pirated goods,
          sales, distribution or access to counterfeit music, movies, software,
          or other proprietary materials without the appropriate authorization
          from the rights holder or other intellectual property or proprietary
          rights infringement.
        </li>
        <li>
          Entities engaged in the sale of goods or services that are illegally
          imported or exported.
        </li>
        <li>
          Entities engaged in the business of betting or gambling including
          lotteries, raffles, bidding fee auctions, sports forecasting or odds
          making, fantasy sports leagues with cash prizes, internet gaming
          contests, sweepstakes, games of chance, casinos and gambling equipment
          including "junket operators" that arrange gambling tours, bookmaking,
          racing (for cars and animals).
        </li>
        <li>
          Entities engaged in the sale or distribution of illegal products or
          services.
        </li>
        <li>
          Entities engaged in the sale or distribution of Marijuana or
          recreational drugs, sale of tobacco and cigarettes, illicit drugs,
          psychoactive substance or paraphernalia, magical remedies alcohol or
          alcoholic beverages, e-cigarettes and e-liquid, age-restricted goods
          or services.
        </li>
        <li>
          Entities engaged in the sale or distribution of toxic chemical agents,
          microorganisms.
        </li>
        <li>
          Entities engaged in the manufacture, sale, repair or distribution of
          weapons and munitions, firearms, dual-use goods, military equipment or
          technology, nuclear material, stealth materials, rocket fuel,
          propellant, systems, avionics, navigations systems, sensors, lasers,
          telecommunication equipment, gunpowder and other explosives, fireworks
          and related goods, provision of armed services, private security
          services, mercenary services.
        </li>
        <li>
          Entities or businesses which deal with toxic, hazardous, flammable,
          and radioactive materials, products and services with varying legal
          status on a regional basis, mining, oil drilling and refining.
        </li>
        <li>
          Entities involved in adult entertainment or prostitution, including
          sale or distribution of pornography and other obscene literature,
          imagery or other media or materials, sites offering any
          sexually-related services such as prostitution, escorts, pay-per-view,
          adult live chat or phone conversation features, businesses that
          primarily provide support services to the adult entertainment
          industry.
        </li>
        <li>
          Entities involved in businesses that are prohibited by the applicable
          law or foreign trade policy of the originating/destination country or
          the country where the relevant RBK Payments Ltd. entity is
          BaseAudioContext.
        </li>
      </ul>

      <p className="text-black font-bold">
        RBK Payments Ltd. reserves the right to deny services to the following
        categories of businesses and organizations, if RBK Payments Ltd.
        determines, at its sole discretion, that such business or organization
        presents any anti-money laundering, terrorist financing, KYC or other
        compliance risks:
      </p>
      <ul className="list-disc pl-6 text-black space-y-2">
        <li>Dealers of precious metals or stones or extractive industries.</li>
        <li>
          Shipping and general trading companies operating in free trade zones.
        </li>
        <li>Tours and travel companies.</li>
        <li>Charities or not-for-profits.</li>
        <li>Non government organizations.</li>
        <li>
          Payments to/from and/or customers in high or very high-risk
          geographies.
        </li>
        <li>
          Payments involving electronic gaming platforms that facilitate the
          purchase of virtual gaming asset.
        </li>
        <li>Payments involving motor vehicle dealers.</li>
        <li>Payments involving auctions.</li>
        <li>Payments involving crowdfunding.</li>
        <li>
          Payments involving trade financing, BNPL, Lending services, Debt
          collection agencies.
        </li>
        <li>
          Payments to/from and/or customers in high or very high-risk
          geographies.
        </li>
        <li>Online pharmacies, Tele-medicine or tele-health services.</li>
        <li>
          Organizations set up for educational, cultural, social or political
          purposes.
        </li>
        <li>Transactions involving penny stocks or microcap securities.</li>
        <li>Transactions designed to achieve a particular tax treatment.</li>
        <li>
          Transactions involving embassies, consulates and diplomatic missions.
        </li>
        <li>
          Transactions involving economic citizenship or citizenship by
          investment programs. and/or Transactions involving government
          scholarship programs where the beneficiary is not an educational
          institution.
        </li>
      </ul>
    </div>
  );
};

export default ProhibitedBusinessList;
