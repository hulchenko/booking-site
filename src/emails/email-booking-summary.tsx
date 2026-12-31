import { Column, Link, Row, Section, Text } from "@react-email/components";
import * as React from "react";
import type {
  PriceBreakdown,
  SummaryGroup as Group,
} from "@/lib/booking-presentation";
import { dialable } from "@/lib/phone";
import { cell, groupTitle, label, tapLink } from "./email-styles";

export function SummaryGroup({ group }: { group: Group }) {
  if (group.rows.length === 0) return null;
  return (
    <Section>
      <Text style={groupTitle}>{group.title}</Text>
      {group.rows.map(({ label: name, lines, emphasis }) => {
        const text = lines.flatMap((line, i) => [
          ...(i > 0 ? [<br key={`br-${i}`} />] : []),
          line,
        ]);
        return (
          <Row key={name}>
            <Column style={label}>{name}</Column>
            <Column style={cell}>
              {emphasis ? <strong>{text}</strong> : text}
            </Column>
          </Row>
        );
      })}
    </Section>
  );
}

export function EstimateGroup({ price }: { price: PriceBreakdown }) {
  const rows = price.lines.map(({ label: name, value, total }) => ({
    label: name,
    lines: [value],
    emphasis: total,
  }));
  return (
    <SummaryGroup
      group={{
        title: "Estimate",
        rows: [{ label: "Time", lines: [price.time] }, ...rows],
      }}
    />
  );
}

/** Tap to call or to write. The name is already in the heading. */
export function CustomerContact({
  email,
  phone,
  replySubject,
}: {
  email: string;
  phone?: string;
  replySubject: string;
}) {
  const links = [
    ...(phone ? [["Phone", phone, `tel:${dialable(phone)}`]] : []),
    [
      "Email",
      email,
      `mailto:${email}?subject=${encodeURIComponent(replySubject)}`,
    ],
  ];
  return (
    <Section>
      <Text style={groupTitle}>Customer</Text>
      {links.map(([name, value, href]) => (
        <Row key={name}>
          <Column style={{ ...label, verticalAlign: "middle" }}>{name}</Column>
          <Column>
            <Link href={href} style={tapLink}>
              {value}
            </Link>
          </Column>
        </Row>
      ))}
    </Section>
  );
}
