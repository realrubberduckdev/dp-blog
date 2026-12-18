import { graphql, StaticQuery } from 'gatsby';
import { getSrc, type IGatsbyImageData } from 'gatsby-plugin-image';
import styled from '@emotion/styled';

import config from '../../website-config';

const SubscribeOverlayLogo = styled.img`
  position: fixed;
  top: 23px;
  left: 30px;
  height: 30px;
`;

interface SiteNavLogoProps {
  logo?: {
    childImageSharp: {
      gatsbyImageData: IGatsbyImageData;
    };
  };
}

const SubscribeLogo = () => (
  <StaticQuery
    query={graphql`query SubscribeOverlayLogo {
  logo: file(relativePath: {eq: "img/rubber-duck-logo.png"}) {
    childImageSharp {
      gatsbyImageData(layout: FIXED)
    }
  }
}`}
    // tslint:disable-next-line:react-this-binding-issue
    render={(data: SiteNavLogoProps) =>
      data.logo && (
        <SubscribeOverlayLogo src={getSrc(data.logo.childImageSharp.gatsbyImageData)} alt={config.title} />
      )}
  />
);

export default SubscribeLogo;
