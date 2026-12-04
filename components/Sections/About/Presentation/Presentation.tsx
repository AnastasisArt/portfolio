"use client";
import { useState } from "react";
import { Container, Title, Subtitle, Text, StrongText } from "./styles";
import type { Common } from "@/lib/i18n/dicts";
import { Accordion } from "@/components/ui/Accordion/Accordion";

type Props = Pick<Common, "subtitle_role" | "about_text">;

export default function Presentation({ subtitle_role, about_text }: Props) {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const { intro, vision, goals } = about_text.sections;

  const handleToggle = (index: number)=> {
    if (openIndex !== index) setOpenIndex(index);
  };

  return (
    <Container>
      <Title>
        initializing{" "}
        <span className="ana">
          Ana <span className="dots" />
        </span>
        <Subtitle>{subtitle_role}</Subtitle>
      </Title>

      <Accordion
        title={intro.title}
        isOpen={openIndex === 0}
        onToggle={()=> handleToggle(0)}
      >
        <Text>
          {intro.text1}
          <StrongText>{intro.text_strong1}</StrongText>
          {intro.text2}
          <StrongText>{intro.text_strong2}</StrongText>
          {intro.text3}
        </Text>
      </Accordion>

      <Accordion
        title={vision.title}
        isOpen={openIndex === 1}
        onToggle={()=> handleToggle(1)}
      >
        <Text>
          {vision.text1}
          <StrongText>{vision.text_strong1}</StrongText>
          {vision.text2}
          <StrongText>{vision.text_strong2}</StrongText>
          {vision.text3}
          <StrongText>{vision.text_strong3}</StrongText>
          {vision.text4}
          <StrongText>{vision.text_strong4}</StrongText>
          {vision.text5}
          <StrongText>{vision.text_strong5}</StrongText>
          {vision.text6}
        </Text>
      </Accordion>

      <Accordion
        title={goals.title}
        isOpen={openIndex === 2}
        onToggle={()=> handleToggle(2)}
      >
        <Text>
          {goals.text1}
          {goals.text2}
          {goals.text3}
          <StrongText>{goals.text_strong1}</StrongText>
          {goals.text4}
          <StrongText>{goals.text_strong2}</StrongText>
          {goals.text5}
        </Text>
      </Accordion>
    </Container>
  );
}
