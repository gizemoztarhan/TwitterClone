const UserAvatar = ({ photo, name }) => {
  return (
    <img
      src={photo}
      alt={name}
      className="size-8.75 md:size-11.25 rounded-full"
    />
  );
};

export default UserAvatar;
