import logging
from django.contrib.auth import get_user_model
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from config.settings.local import SITE_NAME, DEFAULT_FROM_EMAIL


User = get_user_model()


logger = logging.getLogger(__name__)


def send_warning_email(user: User, title: str, description: str):
    try:
        subject = f"Warning! {user.get_full_name}, you have been reported!"
        context = {
            "user": user,
            "site_name": SITE_NAME,
            "title": title,
            "description": description,
        }
        html_email = render_to_string("emails/warning_email.html", context)
        text_email = strip_tags(html_email)
        from_email = DEFAULT_FROM_EMAIL
        recipient_list = [user.email]
        email = EmailMultiAlternatives(subject, text_email, from_email, recipient_list)

        email.attach_alternative(html_email, "text/html")
        email.send()
    except Exception as e:
        logger.error(
            f"Failed to send warning email for '{user.get_full_name}':{e}",
            exc_info=True,
        )


def send_deactivation_email(user: User, title: str, description: str):
    try:
        subject = f"Warning! Account deactivation and eviction! {user.get_full_name}, you have been reported 5 times!"
        context = {
            "user": user,
            "site_name": SITE_NAME,
            "title": title,
            "description": description,
        }
        html_email = render_to_string("emails/deactivation_email.html", context)
        text_email = strip_tags(html_email)
        from_email = DEFAULT_FROM_EMAIL
        recipient_list = [user.email]
        email = EmailMultiAlternatives(subject, text_email, from_email, recipient_list)

        email.attach_alternative(html_email, "text/html")
        email.send()
    except Exception as e:
        logger.error(
            f"Failed to send deactivation email for '{user.get_full_name}':{e}",
            exc_info=True,
        )
