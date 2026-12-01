import NextLink from 'next/link';
import { Box, Button, Container, Heading, SimpleGrid, Text } from '@chakra-ui/react';
import SiteShell from '../../components/SiteShell';
import PageHeader from '../../components/PageHeader';

export default function EventsPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Events" title="Gather. Question. Grow.">Join conversations and learning experiences that connect enduring wisdom with the world we inhabit.</PageHeader>
      <Container maxW="1050px" py={16}>
        <Box as="section" aria-labelledby="upcoming-events">
          <Heading id="upcoming-events" fontSize={{ base: '32px', md: '40px' }} fontWeight="400">Upcoming events</Heading>
          <Text mt={3} mb={8} color="#625b52" fontSize="18px">Join our upcoming events and learning experiences.</Text>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            <Box as="article" border="1px solid" borderColor="brand.mist" bg="brand.parchment" p={{ base: 7, md: 9 }}>
              <Text fontSize="14px" color="brand.saffron" fontWeight="600">Vishwa Hitay × GTPN · Hackathon 2027</Text>
              <Heading as="h3" mt={3} fontSize="30px" fontWeight="400">Nyāya Setu</Heading>
              <Text mt={4} color="#625b52" fontSize="18px" lineHeight="1.8">Build AI tools for justice. Teams of 3–4 will work on PARKHO and NAAPO, with a ₹1,00,000 prize pool and a ₹200 registration fee per team.</Text>
              <Text mt={4} color="#625b52" fontSize="16px">Registration closes 27 December 2026. Build week: 4–13 January 2027. Final: 14 January 2027 at Freedom Park, Bengaluru.</Text>
              <Button as="a" href="https://registration-web-production-e1a649ec.up.railway.app/register" mt={7} variant="gold">Register your team</Button>
            </Box>
            <Box as="article" border="1px solid" borderColor="brand.mist" bg="brand.parchment" p={{ base: 7, md: 9 }}>
              <Heading as="h3" fontSize="30px" fontWeight="400">The next Vishwa Dialogue</Heading>
              <Text mt={4} color="#625b52" fontSize="18px" lineHeight="1.8">A live exchange on leadership, responsibility and human flourishing.</Text>
              <Button as={NextLink} href="/contact" mt={7} variant="gold">Ask about this event</Button>
            </Box>
          </SimpleGrid>
        </Box>
      </Container>
    </SiteShell>
  );
}
