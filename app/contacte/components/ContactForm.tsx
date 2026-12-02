"use client"
import { useRef, useState } from 'react';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { useContactForm } from '../hooks/useContactForm';
import { siteConfig } from '@/app/_lib/siteConfig';
import { BasicInformation } from './BasicInformation';
import { ServiceTypeSelector } from './ServiceTypeSelector';
import { ServiceSpecificFields } from './ServiceSpecificFields';
import { MessageField } from './MessageField';
import { ContactPreferences } from './ContactPreferences';
import { PrivacyPolicy } from './PrivacyPolicy';
import { SubmitButton } from './SubmitButton';

export const ContactForm = () => {
    const {
        formData,
        status,
        errors,
        updateField,
        handleSubmit,
        isFormValid,
        markFieldAsTouched,
        setTurnstileToken,
    } = useContactForm();

    const turnstileRef = useRef<TurnstileInstance | null>(null);
    const [turnstileFailed, setTurnstileFailed] = useState(false);

    // When the form is reset (success / honeypot silent-success) or when a
    // submission fails, clear the widget so the next submission gets a
    // fresh, unconsumed token.
    const handleFormSubmitWrapped = async (e: React.FormEvent<HTMLFormElement>) => {
        await handleSubmit(e);
        // The handleSubmit flow clears formData.turnstileToken on error/reset.
        // Force the widget to re-challenge so it emits a new token.
        turnstileRef.current?.reset();
    };

    return (
        <main className="bg-lilac">
            <form onSubmit={handleFormSubmitWrapped} className="max-w-2xl mx-auto pt-25 p-6 space-y-6">
                {/* Basic Information Section */}
                <BasicInformation formData={formData} updateField={updateField} errors={errors} markFieldAsTouched={markFieldAsTouched} />

                {/* Honeypot Field - Anti-bot trap */}
                <input
                    type="text"
                    name="website"
                    value={formData.website || ''}
                    onChange={(e) => updateField('website', e.target.value)}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                />

                {/* Service Type Selection */}
                <ServiceTypeSelector
                    formData={formData}
                    updateField={updateField}
                />

                {/* Service-Specific Conditional Fields */}
                <ServiceSpecificFields formData={formData} updateField={updateField} errors={errors} />

                {/* Message Field */}
                <MessageField formData={formData} updateField={updateField} errors={errors} />

                {/* Contact Preferences */}
                <ContactPreferences formData={formData} updateField={updateField} />

                {/* Privacy Policy */}
                <PrivacyPolicy formData={formData} updateField={updateField} errors={errors} />

                {/* Cloudflare Turnstile (managed). Must stay visible: when Cloudflare
                    asks for an interactive check, a hidden widget can never emit a token. */}
                <Turnstile
                    ref={turnstileRef}
                    siteKey={siteConfig.turnstileSiteKey}
                    onSuccess={(token) => {
                        setTurnstileFailed(false);
                        setTurnstileToken(token);
                    }}
                    onError={() => {
                        setTurnstileToken('');
                        setTurnstileFailed(true);
                    }}
                    onUnsupported={() => setTurnstileFailed(true)}
                    onExpire={() => {
                        setTurnstileToken('');
                        turnstileRef.current?.reset();
                    }}
                    options={{
                        theme: 'light',
                        size: 'flexible',
                        action: 'contact_form',
                        refreshExpired: 'auto',
                    }}
                />
                {turnstileFailed && (
                    <p role="alert" className="text-sm text-red-700">
                        No s&apos;ha pogut completar la verificació de seguretat. Recarrega la pàgina o
                        escriu-nos directament a{' '}
                        <a href={`mailto:${siteConfig.contactEmail}`} className="underline">{siteConfig.contactEmail}</a>
                        {' '}o per{' '}
                        <a href={`https://wa.me/${siteConfig.contactPhoneWa}`} target="_blank" rel="noopener noreferrer" className="underline">WhatsApp</a>.
                    </p>
                )}

                {/* Submit Button */}
                <SubmitButton status={status} isFormValid={isFormValid()} />
            </form>
        </main>
    );
};
