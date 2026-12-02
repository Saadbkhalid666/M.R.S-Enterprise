import React from 'react';
import { MapPin, Mail, Phone, MessageCircle, Clock, Globe } from 'lucide-react';
import Split from './common/Split';
import { CONTACT as C } from '../data/content';

const Row = ({ icon: I, label, children }) => (
  <div className="crow"><I size={22} /><div><h5>{label}</h5>{children}</div></div>
);

export default function ContactSection() {
  return (
    <section id="contact" className="sec light">
      <div className="wrap contact">
        <div>
          <Split text={C.title} className="display" />
          <div className="c-cta">
            <a className="btn btn-ink" href={C.whatsapp.href} target="_blank" rel="noreferrer">{C.whatsapp.text}</a>
            <a className="btn btn-line" href={C.email.href}>Request Quotation</a>
          </div>
        </div>
        <div>
          <Row icon={MapPin} label={C.address.label}><a href={C.address.href} target="_blank" rel="noreferrer">{C.address.text}</a></Row>
          <Row icon={Mail} label={C.email.label}><a href={C.email.href}>{C.email.text}</a></Row>
          <Row icon={Phone} label={C.phone.label}><a href={C.phone.href}>{C.phone.text}</a></Row>
          <Row icon={MessageCircle} label={C.whatsapp.label}><a href={C.whatsapp.href} target="_blank" rel="noreferrer">{C.whatsapp.text}</a></Row>
          <Row icon={Clock} label={C.hours.label}><p>{C.hours.lines[0]}<br />{C.hours.lines[1]}</p></Row>
          <Row icon={Globe} label={C.timezone.label}><p>{C.timezone.text}</p></Row>
        </div>
      </div>
    </section>
  );
}
