import { Heading, Text, ScrollView, Image, VStack } from "@gluestack-ui/themed";
import { Header } from "../components";
import { useLocalSearchParams } from "expo-router";

const NewsDetail = () => {
  const params = useLocalSearchParams();
  const { title, date, image, content } = params;

  return (
    <>
      <Header title="News Detail" withBack={true} />
      <ScrollView flex={1} padding={"$4"} backgroundColor="$backgroundLight0">
        <VStack space="md" alignItems="center">
          {/* Gambar Berita */}
          {image && (
            <Image
              source={{ uri: image }}
              alt="News Image"
              width="100%"
              height={200}
              borderRadius="$lg"
              resizeMode="cover"
            />
          )}

          {/* Judul */}
          <Heading size="lg" textAlign="center" mt="$3">
            {title}
          </Heading>

          {/* Tanggal */}
          <Text color="$muted400" fontSize="$sm" textAlign="center">
            {date}
          </Text>

          {/* Isi Konten */}
          <Text mt="$4" lineHeight="$lg" textAlign="justify">
            {content}
          </Text>
        </VStack>
      </ScrollView>
    </>
  );
};

export default NewsDetail;
