require('@nomiclabs/hardhat-waffle');

module.exports = {
  solidity: '0.8.9',
  networks: {
    goerli: {
      url: 'https://eth-goerli.g.alchemy.com/v2/_gAIs_gQaQfQvoG9htPEmQHvjwbwa2IR',
      accounts: ['ad61752b2e590a4955a8acc30c1dd8e3219a2f50e4542735f295e918d7bee348'],
    },
  },
};