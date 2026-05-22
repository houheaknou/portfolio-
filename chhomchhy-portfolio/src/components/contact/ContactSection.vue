<script setup>
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { useContactForm } from '@/composables/useContactForm.js'
import { usePortfolioStore } from '@/stores/portfolio.js'

const { form, errors, loading, submitted, submit, reset } = useContactForm()
const store = usePortfolioStore()

const contactItems = [
  { icon: '📧', label: 'Email',    value: store.profile.email,    href: `mailto:${store.profile.email}`,   bg: 'from-blue-500/15 to-cyan-500/15',    border: 'border-blue-500/15'   },
  { icon: '📱', label: 'Phone',    value: store.profile.phone,    href: `tel:${store.profile.phone}`,       bg: 'from-green-500/15 to-emerald-500/15', border: 'border-green-500/15'  },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/chhomchhy', href: store.profile.linkedin, external: true, bg: 'from-violet-500/15 to-blue-500/15', border: 'border-violet-500/15' },
  { icon: '📍', label: 'Location', value: store.profile.location, href: null,                               bg: 'from-orange-500/15 to-amber-500/15',  border: 'border-orange-500/15' },
]
</script>

<template>
  <section id="contact" class="section-dark" aria-labelledby="contact-heading">
    <!-- Background glow -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div class="orb orb-blue w-[500px] h-[500px] -left-32 top-1/2 -translate-y-1/2 opacity-10" style="filter:blur(120px)"></div>
    </div>

    <div class="container-main relative z-10">
      <SectionTitle
        label="Contact"
        subtitle="Have a project in mind? Let's work together to deliver precise MEP solutions"
      >
        <span id="contact-heading">Get In Touch</span>
      </SectionTitle>

      <div class="grid lg:grid-cols-5 gap-10">

        <!-- ── Info cards ── -->
        <div class="lg:col-span-2 space-y-4 reveal">
          <a
            v-for="item in contactItems"
            :key="item.label"
            :href="item.href || undefined"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener' : undefined"
            :class="[
              'group flex items-center gap-4 glass rounded-2xl p-5 border transition-all duration-300',
              item.border,
              item.href ? 'hover:scale-[1.02] cursor-pointer hover:shadow-xl hover:shadow-blue-500/8' : 'cursor-default',
            ]"
          >
            <div
              :class="[
                'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl shrink-0',
                'transition-transform duration-200 group-hover:scale-110',
                item.bg,
              ]"
            >
              {{ item.icon }}
            </div>
            <div class="min-w-0">
              <div class="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mb-0.5">{{ item.label }}</div>
              <span class="text-white text-sm font-medium truncate block group-hover:text-blue-400 transition-colors duration-200">
                {{ item.value }}
              </span>
            </div>
            <svg v-if="item.href" class="w-4 h-4 text-slate-600 group-hover:text-blue-400 ml-auto shrink-0 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>

          <!-- CV card -->
          <div class="glass rounded-2xl p-5 border border-blue-500/10">
            <p class="text-sm text-slate-400 mb-4 leading-relaxed">
              Download my CV for a full overview of my experience, skills, and qualifications.
            </p>
            <a
              :href="store.profile.cvUrl"
              download
              class="btn-primary w-full justify-center py-3 text-sm"
            >
              📄 Download CV
            </a>
          </div>
        </div>

        <!-- ── Contact Form ── -->
        <div class="lg:col-span-3 reveal reveal-delay-2">
          <Transition name="page" mode="out-in">

            <!-- Success -->
            <div v-if="submitted" key="success" class="glass rounded-2xl p-14 text-center border border-green-500/15">
              <div class="text-7xl mb-6 animate-bounce">🎉</div>
              <h3 class="text-2xl font-bold text-white mb-3">Message Sent!</h3>
              <p class="text-slate-400 mb-8 max-w-sm mx-auto leading-relaxed">
                Thank you for reaching out. I'll get back to you as soon as possible.
              </p>
              <button @click="reset" class="btn-outline">
                ✉️ Send Another Message
              </button>
            </div>

            <!-- Form -->
            <form v-else key="form" @submit.prevent="submit" novalidate class="glass rounded-2xl p-8 border border-white/6 space-y-5">

              <div class="grid sm:grid-cols-2 gap-5">
                <!-- Name -->
                <div>
                  <div class="float-group">
                    <input
                      id="name" v-model="form.name" type="text"
                      placeholder="Your full name" autocomplete="name"
                      :class="['float-input', errors.name && 'error']"
                    />
                    <label for="name" class="float-label">Full Name *</label>
                  </div>
                  <p v-if="errors.name" class="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                    <span class="text-red-400">⚠</span> {{ errors.name }}
                  </p>
                </div>

                <!-- Email -->
                <div>
                  <div class="float-group">
                    <input
                      id="email" v-model="form.email" type="email"
                      placeholder="your@email.com" autocomplete="email"
                      :class="['float-input', errors.email && 'error']"
                    />
                    <label for="email" class="float-label">Email Address *</label>
                  </div>
                  <p v-if="errors.email" class="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                    <span>⚠</span> {{ errors.email }}
                  </p>
                </div>
              </div>

              <!-- Phone -->
              <div class="float-group">
                <input
                  id="phone" v-model="form.phone" type="tel"
                  placeholder="+855 12 345 678" autocomplete="tel"
                  class="float-input"
                />
                <label for="phone" class="float-label">Phone Number (optional)</label>
              </div>

              <!-- Subject -->
              <div>
                <div class="float-group">
                  <input
                    id="subject" v-model="form.subject" type="text"
                    placeholder="e.g. MEP BOQ for Commercial Building"
                    :class="['float-input', errors.subject && 'error']"
                  />
                  <label for="subject" class="float-label">Subject *</label>
                </div>
                <p v-if="errors.subject" class="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                  <span>⚠</span> {{ errors.subject }}
                </p>
              </div>

              <!-- Message -->
              <div>
                <div class="float-group">
                  <textarea
                    id="message" v-model="form.message" rows="5"
                    placeholder="Describe your project, requirements, and timeline..."
                    :class="['float-input', errors.message && 'error']"
                  ></textarea>
                  <label for="message" class="float-label">Message *</label>
                </div>
                <p v-if="errors.message" class="mt-1.5 text-xs text-red-400 flex items-center gap-1.5">
                  <span>⚠</span> {{ errors.message }}
                </p>
              </div>

              <!-- Submit -->
              <button
                type="submit"
                :disabled="loading"
                class="btn-primary w-full justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                <span v-if="loading" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span v-else>📨</span>
                {{ loading ? 'Sending…' : 'Send Message' }}
              </button>
            </form>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>
