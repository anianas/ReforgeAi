import React from 'react';
import {
  ChakraProvider, extendTheme, Box, Flex, Text, Card, CardBody,
  Badge, Button, Avatar, Table, Thead, Tbody, Tr, Th, Td,
  TableContainer, Stat, StatLabel, StatNumber, Grid, GridItem,
  HStack,
} from '@chakra-ui/react';

const chakraTheme = extendTheme({
  config: { initialColorMode: 'light', useSystemColorMode: false },
  styles: { global: {} }, // don't override the app's body styles
  colors: { teal: { 50: '#E6FFFA', 500: '#319795', 600: '#2C7A7B' } },
});

const NAV_ITEMS = ['Overview', 'Contacts', 'Pipeline', 'Reports', 'Settings'];

const TABLE_DATA = [
  { name: 'Acme Corp', status: 'Active', value: '$124K', owner: 'J. Davis' },
  { name: 'Globex Inc', status: 'Lead', value: '$89K', owner: 'S. Mills' },
  { name: 'Initech', status: 'Closed', value: '$210K', owner: 'B. Scott' },
  { name: 'Umbrella Ltd', status: 'Active', value: '$54K', owner: 'A. Kim' },
];

const statusScheme = (s) => ({ Active: 'green', Lead: 'blue', Closed: 'gray' }[s] || 'gray');

const ChakraPreview = () => (
  <ChakraProvider theme={chakraTheme} resetCSS={false}>
    <Flex direction="column" h="100%" bg="gray.50" fontFamily="system-ui, sans-serif">
      {/* Header */}
      <Flex
        h="48px" bg="white" align="center" px={4}
        justify="space-between"
        borderBottom="1px solid" borderColor="gray.200"
        boxShadow="sm" flexShrink={0}
      >
        <HStack spacing={2}>
          <Box w={5} h={5} bg="teal.500" borderRadius="md" />
          <Text fontWeight="bold" fontSize="sm" color="gray.800">DesignForge CRM</Text>
        </HStack>
        <HStack spacing={2}>
          <Button colorScheme="teal" size="xs">+ New Deal</Button>
          <Avatar size="xs" bg="teal.500" name="JD" />
        </HStack>
      </Flex>

      <Flex flex={1} minH={0}>
        {/* Sidebar */}
        <Box w="150px" bg="white" borderRight="1px solid" borderColor="gray.200" py={2} flexShrink={0} overflow="auto">
          {NAV_ITEMS.map((item, i) => (
            <Box
              key={item}
              px={3} py={2}
              bg={i === 0 ? 'teal.50' : 'transparent'}
              color={i === 0 ? 'teal.600' : 'gray.600'}
              fontWeight={i === 0 ? 600 : 400}
              fontSize="sm"
              cursor="pointer"
              _hover={{ bg: 'gray.50' }}
            >
              {item}
            </Box>
          ))}
        </Box>

        {/* Main */}
        <Box flex={1} p={3} overflow="auto" bg="gray.50">
          <Grid templateColumns="repeat(3, 1fr)" gap={3} mb={3}>
            {[
              { label: 'Revenue', value: '$847K' },
              { label: 'Active Deals', value: '142' },
              { label: 'Closed', value: '28' },
            ].map((s) => (
              <GridItem key={s.label}>
                <Card variant="elevated" shadow="sm" bg="white">
                  <CardBody p={3}>
                    <Stat>
                      <StatLabel fontSize="xs" color="gray.500">{s.label}</StatLabel>
                      <StatNumber fontSize="xl" color="teal.600">{s.value}</StatNumber>
                    </Stat>
                  </CardBody>
                </Card>
              </GridItem>
            ))}
          </Grid>

          <Card shadow="sm" bg="white">
            <CardBody p={0}>
              <TableContainer>
                <Table size="sm" variant="simple">
                  <Thead bg="gray.50">
                    <Tr>
                      {['Company', 'Status', 'Value', 'Owner'].map((h) => (
                        <Th key={h} fontSize="10px" color="gray.500">{h}</Th>
                      ))}
                    </Tr>
                  </Thead>
                  <Tbody>
                    {TABLE_DATA.map((row) => (
                      <Tr key={row.name} _hover={{ bg: 'gray.50' }}>
                        <Td fontSize="xs" fontWeight={600} color="gray.800">{row.name}</Td>
                        <Td>
                          <Badge colorScheme={statusScheme(row.status)} fontSize="9px" borderRadius="md">
                            {row.status}
                          </Badge>
                        </Td>
                        <Td fontSize="xs" color="gray.700">{row.value}</Td>
                        <Td fontSize="xs" color="gray.500">{row.owner}</Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
            </CardBody>
          </Card>
        </Box>
      </Flex>
    </Flex>
  </ChakraProvider>
);

export default ChakraPreview;
